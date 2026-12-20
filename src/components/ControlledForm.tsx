
import { useState, type ChangeEvent, type FormEvent } from "react";

interface EmpregadoData {
  nome: string;
  morada: string;
  email: string;
  sexo: "Masculino" | "Feminino" | "Gato" | "";
  habilitacoes:
    | "12º ano"
    | "Licenciatura"
    | "Mestrado"
    | "Doutoramento";
}

interface FormsErros {
  nome?: string;
  morada?: string;
  email?: string;
  sexo?: string;
}

const estadoInicial: EmpregadoData = {
  nome: "",
  morada: "",
  email: "",
  sexo: "",
  habilitacoes: "12º ano",
};

function FichaEmpregadoControlled(): React.JSX.Element {
  const [formData, setFormData] =
    useState<EmpregadoData>(estadoInicial);

  const [erros, setErros] = useState<FormsErros>({});
  const [dadosSubmetidos, setDadosSubmetidos] =
    useState<EmpregadoData | null>(null);
  const [msg, setMsg] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validarFormulario = (): boolean => {
    const novosErros: FormsErros = {};

    if (!formData.nome.trim()) {
      novosErros.nome = "O nome é obrigatório";
    }

    if (!formData.morada.trim()) {
      novosErros.morada = "A morada é obrigatória";
    }

    if (!formData.email.trim()) {
      novosErros.email = "O email é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      novosErros.email = "O formato do email é inválido";
    }

    if (!formData.sexo) {
      novosErros.sexo = "O sexo é obrigatório";
    }

    setErros(novosErros);

    return Object.keys(novosErros).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (validarFormulario()) {
      setDadosSubmetidos(formData);
      setMsg("Dados submetidos com sucesso!");

      console.log("Dados validados:", formData);
    } else {
      setDadosSubmetidos(null);
      setMsg("Por favor, corrija os erros acima.");
    }
  };

  const handleReset = () => {
    setFormData(estadoInicial);
    setErros({});
    setDadosSubmetidos(null);
    setMsg("Informação resetada.");
  };

  return (
    <div style={{ maxWidth: "500px", margin: "2rem auto" }}>
      <h2 style={{ color: "navy" }}>
        Ficha de Empregado (Controlada)
      </h2>

      <hr />

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="nome">Nome: *</label>

          <input
            type="text"
            id="nome"
            name="nome"
            className="form-control"
            value={formData.nome}
            onChange={handleChange}
          />

          {erros.nome && (
            <span style={{ color: "red" }}>
              {erros.nome}
            </span>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="morada">Morada: *</label>

          <input
            type="text"
            id="morada"
            name="morada"
            className="form-control"
            value={formData.morada}
            onChange={handleChange}
          />

          {erros.morada && (
            <span style={{ color: "red" }}>
              {erros.morada}
            </span>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="email">Email: *</label>

          <input
            type="email"
            id="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
          />

          {erros.email && (
            <span style={{ color: "red" }}>
              {erros.email}
            </span>
          )}
        </div>

        <div className="mb-3">
          <label>Sexo: *</label>

          {(["Masculino", "Feminino", "Gato"] as const).map(
            (opcao) => (
              <div key={opcao}>
                <input
                  type="radio"
                  name="sexo"
                  id={`sexo-${opcao}`}
                  value={opcao}
                  checked={formData.sexo === opcao}
                  onChange={handleChange}
                />

                <label htmlFor={`sexo-${opcao}`}>
                  {opcao}
                </label>
              </div>
            )
          )}

          {erros.sexo && (
            <span style={{ color: "red" }}>
              {erros.sexo}
            </span>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="habilitacoes">
            Habilitações Literárias:
          </label>

          <select
            id="habilitacoes"
            name="habilitacoes"
            className="form-select"
            value={formData.habilitacoes}
            onChange={handleChange}
          >
            <option value="12º ano">12º ano</option>
            <option value="Licenciatura">Licenciatura</option>
            <option value="Mestrado">Mestrado</option>
            <option value="Doutoramento">Doutoramento</option>
          </select>
        </div>

        <div style={{ display: "flex", gap: "1rem" }}>
          <button type="submit" className="btn btn-primary">
            Submeter ficha
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="btn btn-secondary"
          >
            Limpar
          </button>
        </div>

        <p style={{ color: "crimson" }}>{msg}</p>
      </form>

      {dadosSubmetidos && (
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            backgroundColor: "#f4f8fb",
            borderLeft: "4px solid #0066cc",
          }}
        >
          <h3>Dados Registados com Sucesso:</h3>

          <pre>
            {JSON.stringify(dadosSubmetidos, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default FichaEmpregadoControlled;
