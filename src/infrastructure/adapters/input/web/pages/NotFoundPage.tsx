import { FileQuestion } from "lucide-react";
import { useNavigate } from "react-router";

import HTTPErrorLayout from "@web/layouts/HTTPErrorLayout";

export default function ForbiddenPage() {
  const navigate = useNavigate();

  return (
    <HTTPErrorLayout
      statusCode={404}
      icon={FileQuestion}
      title="Página não encontrada!"
      description="A página que você está tentando acessar não existe ou pode ter sido removida. Verifique o endereço informado e tente novamente."
      buttonText="Voltar"
      onButtonClick={() => navigate("/")}
    />
  );
}
