import { DeviceForm } from "@web/features/devices/components/DeviceForm";
import { type DevicesFormOutput } from "@web/features/devices/schemas/DevicesSchema";
import { useNavigate } from "react-router";

const CreateDevicePage = () => {
  const navigate = useNavigate();

  const handleCreateDevice = async (data: DevicesFormOutput) => {
    console.log(data);
  };

  return (
    <DeviceForm
      title="Informações do Dispositivo"
      description="Dados básicos do dispositivo que será cadastrado."
      submitLabel="Cadastrar dispositivo"
      cancelLabel="Cancelar"
      onSubmit={handleCreateDevice}
      onCancel={() => navigate(-1)}
    />
  );
};

export default CreateDevicePage;
