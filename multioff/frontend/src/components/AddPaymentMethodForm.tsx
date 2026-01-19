import { useState } from "react";
import Button from "./ui/Button";
import { createPaymentMethod } from "../services/payment-method.service";

type PaymentType = "CARD" | "PAYPAL" | "CASH";

export default function AddPaymentMethodForm({
  onSuccess,
  onCancel,
}: {
  onSuccess: () => void;
  onCancel: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState<PaymentType>("CARD");

  const [form, setForm] = useState({
    holder: "",
    brand: "",
    last4: "",
    expMonth: "",
    expYear: "",
    email: "",
    document: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (type === "CARD") {
      await createPaymentMethod({
        type: "CARD",
        holder: form.holder,
        brand: form.brand,
        last4: form.last4,
        expMonth: Number(form.expMonth),
        expYear: Number(form.expYear),
      });
    }

    if (type === "PAYPAL") {
      await createPaymentMethod({
        type: "PAYPAL",
        holder: form.email,
        last4: "0000",
        expMonth: 1,
        expYear: 2099,
      });
    }

    if (type === "CASH") {
      await createPaymentMethod({
        type: "CASH",
        holder: form.document,
        last4: "0000",
        expMonth: 1,
        expYear: 2099,
      });
    }

    setLoading(false);
    onSuccess();
  };

  const inputClass =
    "w-full mt-1 px-3 py-2 rounded-lg bg-[#0f1224] border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4e5fff]";

  const selectClass =
    "w-full mt-1 px-3 py-2 rounded-lg bg-[#0f1224] border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-[#4e5fff]";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#13112e] rounded-xl p-4 space-y-4 text-white"
    >
      {/* MÉTODO */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { id: "CARD", label: "💳 Tarjeta" },
          { id: "PAYPAL", label: "🟦 PayPal" },
          { id: "CASH", label: "💸 Efecty" },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setType(m.id as PaymentType)}
            className={`px-3 py-2 rounded-lg text-sm transition ${
              type === m.id
                ? "bg-[#4e5fff] text-white"
                : "bg-white/5 text-gray-300 hover:bg-white/10"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* TARJETA */}
      {type === "CARD" && (
        <>
          <div>
            <label className="text-sm text-gray-300">Titular</label>
            <input
              name="holder"
              value={form.holder}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">
              Marca de la tarjeta
            </label>
            <select
              name="brand"
              value={form.brand}
              onChange={handleChange}
              required
              className={selectClass}
            >
              <option value="">Selecciona una marca</option>
              <option value="VISA">VISA</option>
              <option value="MASTERCARD">MasterCard</option>
              <option value="AMEX">American Express</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-300">
              Últimos 4 dígitos
            </label>
            <input
              name="last4"
              maxLength={4}
              value={form.last4}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-gray-300">Mes</label>
              <select
                name="expMonth"
                value={form.expMonth}
                onChange={handleChange}
                required
                className={selectClass}
              >
                <option value="">Mes</option>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-300">Año</label>
              <select
                name="expYear"
                value={form.expYear}
                onChange={handleChange}
                required
                className={selectClass}
              >
                <option value="">Año</option>
                {Array.from({ length: 8 }, (_, i) => (
                  <option key={i} value={2025 + i}>
                    {2025 + i}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </>
      )}

      {/* PAYPAL */}
      {type === "PAYPAL" && (
        <div>
          <label className="text-sm text-gray-300">
            Correo de PayPal
          </label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
      )}

      {/* EFECTY */}
      {type === "CASH" && (
        <div>
          <label className="text-sm text-gray-300">
            Documento de identidad
          </label>
          <input
            name="document"
            value={form.document}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
      )}

      {/* ACCIONES */}
      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="text-sm text-gray-400 hover:text-white"
        >
          Cancelar
        </button>

        <Button loading={loading} disabled={loading}>
          Guardar método
        </Button>
      </div>
    </form>
  );
}
