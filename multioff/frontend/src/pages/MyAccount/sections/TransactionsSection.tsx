import { useMyTransactions } from "../../../hooks/useMyTransactions";

function formatDate(date: string | Date) {
  return new Date(date).toLocaleDateString("es-CO", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function TransactionsSection() {
  const { data: transactions = [] } = useMyTransactions();

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Historial de pagos</h1>

      {transactions.length === 0 ? (
        <p className="text-gray-400">No has realizado pagos aún.</p>
      ) : (
        <div className="space-y-4">
          {transactions.map((tx: any) => (
            <div key={tx.id} className="bg-[#13112e] rounded-xl p-4 flex justify-between">
              <div>
                <p className="font-semibold">{tx.account.title}</p>
                <p className="text-sm text-gray-400">{tx.account.platform}</p>
                <p className="text-xs text-gray-500">
                  💳 {tx.paymentMethod.brand} **** {tx.paymentMethod.last4}
                </p>
              </div>

              <div className="text-right">
                <p className="font-semibold text-green-400">${tx.amount}</p>
                <p className="text-xs text-gray-400">{formatDate(tx.createdAt)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
