import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

const BLOCKCHAIR_API = "https://api.blockchair.com/bitcoin";
const TRONSCAN_API = "https://apilist.tronscanapi.com/api";

async function getBTCBalance(address: string) {
  const apiKey = process.env.BLOCKCHAIR_API_KEY;
  const url = `${BLOCKCHAIR_API}/dashboards/address/${address}${
    apiKey ? `?key=${apiKey}` : ""
  }`;

  const res = await fetch(url, {
    next: { revalidate: 30 },
  });

  if (!res.ok) throw new Error("Blockchair API error");

  const json = await res.json();
  const data = json.data?.[address];

  if (!data) throw new Error("Address not found");

  const address_data = data.address;
  const transactions = data.transactions?.slice(0, 5) ?? [];

  // Get transaction details
  const txDetails = [];
  for (const txHash of transactions.slice(0, 5)) {
    try {
      const txRes = await fetch(
        `${BLOCKCHAIR_API}/dashboards/transaction/${txHash}${
          apiKey ? `?key=${apiKey}` : ""
        }`
      );
      const txJson = await txRes.json();
      const tx = txJson.data?.[txHash];

      if (tx) {
        const inputs = tx.inputs ?? [];
        const outputs = tx.outputs ?? [];
        const isIncoming = outputs.some(
          (o: { recipient: string }) => o.recipient === address
        );
        const amount = isIncoming
          ? outputs
              .filter((o: { recipient: string }) => o.recipient === address)
              .reduce(
                (sum: number, o: { value: number }) => sum + o.value,
                0
              ) / 1e8
          : inputs
              .filter(
                (i: { recipient: string }) => i.recipient === address
              )
              .reduce(
                (sum: number, i: { value: number }) => sum + i.value,
                0
              ) / 1e8;

        txDetails.push({
          txHash,
          amount,
          amountUsd: amount * (address_data.price?.usd ?? 0),
          timestamp: new Date(tx.transaction?.time ?? Date.now()),
          confirmations: tx.transaction?.block_id ? 6 : 0,
          type: isIncoming ? "in" : "out",
        });
      }
    } catch {
      // Skip failed tx lookups
    }
  }

  return {
    balance: {
      address,
      cryptoType: "BTC" as const,
      balanceCrypto:
        (address_data.balance ?? 0) / 1e8,
      balanceUsd: address_data.balance_usd ?? 0,
      transactionCount: address_data.transaction_count ?? 0,
      lastUpdated: new Date(),
    },
    transactions: txDetails,
  };
}

async function getUSDTBalance(address: string) {
  // Get account info
  const accountRes = await fetch(
    `${TRONSCAN_API}/account?address=${address}`,
    { next: { revalidate: 30 } }
  );

  if (!accountRes.ok) throw new Error("Tronscan API error");

  const accountJson = await accountRes.json();

  // Find USDT TRC20 balance
  const usdtToken = accountJson.trc20token_balances?.find(
    (t: { tokenId: string }) =>
      t.tokenId === "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t"
  );

  const balanceCrypto = usdtToken
    ? parseFloat(usdtToken.balance) / 1e6
    : 0;

  // Get recent transactions
  const txRes = await fetch(
    `${TRONSCAN_API}/contract/events?address=${address}&limit=5&contract=TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`,
    { next: { revalidate: 30 } }
  );

  const txJson = await txRes.json();
  const txList = txJson.data ?? [];

  const transactions = txList.map(
    (tx: {
      transactionHash: string;
      amount: number;
      timestamp: number;
      transferToAddress: string;
    }) => {
      const amount = tx.amount / 1e6;
      const isIncoming =
        tx.transferToAddress?.toLowerCase() === address.toLowerCase();
      return {
        txHash: tx.transactionHash,
        amount,
        amountUsd: amount, // USDT is pegged to USD
        timestamp: new Date(tx.timestamp),
        confirmations: 20,
        type: isIncoming ? "in" : "out",
      };
    }
  );

  return {
    balance: {
      address,
      cryptoType: "USDT" as const,
      balanceCrypto,
      balanceUsd: balanceCrypto,
      transactionCount: accountJson.trc20token_balances?.length ?? 0,
      lastUpdated: new Date(),
    },
    transactions,
  };
}

export async function GET(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthenticated" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const address = searchParams.get("address");
    const cryptoType = searchParams.get("cryptoType") as
      | "BTC"
      | "USDT"
      | null;

    if (!address || !cryptoType) {
      return NextResponse.json(
        { success: false, error: "address and cryptoType are required" },
        { status: 400 }
      );
    }

    const data =
      cryptoType === "BTC"
        ? await getBTCBalance(address)
        : await getUSDTBalance(address);

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Wallet balance error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch wallet balance" },
      { status: 500 }
    );
  }
}