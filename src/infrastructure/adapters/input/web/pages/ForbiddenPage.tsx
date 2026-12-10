import { ShieldX } from "lucide-react";
import { useNavigate } from "react-router";

import HTTPErrorLayout from "@web/layouts/HTTPErrorLayout";

export default function ForbiddenPage() {
  const navigate = useNavigate();

  return (
    <HTTPErrorLayout
      statusCode={403}
      icon={ShieldX}
      title="Acesso negado!"
      description="Você não possui permissão para acessar este recurso. Entre em contato com o administrador caso acredite que isso seja um engano."
      buttonText="Voltar"
      onButtonClick={() => navigate(-1)}
    />
  );
}
