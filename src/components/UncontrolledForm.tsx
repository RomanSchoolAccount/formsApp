
import { useState, useRef, type FormEvent } from "react";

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

function FichaEmpregadoUncontrolled(): React.JSX.Element {
  const formRef = useRef<HTMLFormElement>(null);

  const [erros, setErros] = useState<FormsErros>({});
  const [msg, setMsg] = useState("");

  const [dadosSubmetidos, setDadosSubmetidos] =
    useState<EmpregadoData | null>(null);

  const validarFormulario = (
    dados: EmpregadoData
  ): boolean => {
    const novosErros: FormsErros = {};

    if (!dados.nome.trim()) {
      novosErros.nome = "O nome é obrigatório";
    }

    if (!dados.morada.trim()) {
      novosErros.morada = "A morada é obrigatória";
    }

    if (!dados.email.trim()) {
      novosErros.email = "O email é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(dados.email)) {
      novosErros.email = "O formato do email é inválido";
    }

    if (!dados.sexo) {
      novosErros.sexo = "O sexo é obrigatório";
    }

    setErros(novosErros);

    return Object.keys(novosErros).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const dadosExtraidos: EmpregadoData = {
      nome: String(formData.get("nome") || ""),
      morada: String(formData.get("morada") || ""),
      email: String(formData.get("email") || ""),
      sexo:
        (formData.get("sexo") as EmpregadoData["sexo"]) || "",
      habilitacoes:
        (formData.get("habilitacoes") as EmpregadoData["habilitacoes"]) ||
        "12º ano",
    };

    if (validarFormulario(dadosExtraidos)) {
      setDadosSubmetidos(dadosExtraidos);
      setMsg("Formulário submetido com sucesso!");

      console.log("Dados extraídos:", dadosExtraidos);
    } else {
      setDadosSubmetidos(null);
      setMsg("Por favor, corrija os erros acima.");
    }
  };

  const handleReset = () => {
    formRef.current?.reset();

    setErros({});
    setMsg("Informação resetada.");
    setDadosSubmetidos(null);
  };

  return (
    <div style={{ maxWidth: "500px", margin: "2rem auto" }}>
      <h2 style={{ color: "darkgreen" }}>
        Ficha de Empregado (Não Controlada)
      </h2>

      <hr />

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="mb-3">
          <label htmlFor="nome">Nome: *</label>

          <input
            type="text"
            id="nome"
            name="nome"
            defaultValue=""
            className="form-control"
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
            defaultValue=""
            className="form-control"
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
            defaultValue=""
            className="form-control"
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
                  defaultChecked={false}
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
            defaultValue="12º ano"
            className="form-select"
          >
            <option value="12º ano">12º ano</option>
            <option value="Licenciatura">Licenciatura</option>
            <option value="Mestrado">Mestrado</option>
            <option value="Doutoramento">Doutoramento</option>
          </select>
        </div>

        <div style={{ display: "flex", gap: "1rem" }}>
          <button type="submit" className="btn btn-success">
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
            backgroundColor: "#f1f8e9",
            borderLeft: "4px solid #2e7d32",
          }}
        >
          <h3>Dados Extraídos com Sucesso:</h3>

          <pre>
            {JSON.stringify(dadosSubmetidos, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default FichaEmpregadoUncontrolled;
