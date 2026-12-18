import { DeviceForm } from "@web/features/devices/components/DeviceForm";
import { type DevicesFormOutput } from "@web/features/devices/schemas/DevicesSchema";
import { useNavigate } from "react-router";

const UpdateDevicePage = () => {
  const navigate = useNavigate();

  const handleUpdateDevice = async (data: DevicesFormOutput) => {
    console.log(data);
  };

  return (
    <DeviceForm
      title="Informações do Dispositivo"
      description="Dados básicos do dispositivo que será atualizado."
      submitLabel="Atualizar dispositivo"
      cancelLabel="Cancelar"
      onSubmit={handleUpdateDevice}
      onCancel={() => navigate(-1)}
    />
  );
};

export default UpdateDevicePage;
