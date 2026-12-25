import { ReactNode, useEffect } from "react";
import Modal from "react-modal";

interface ModalProps {
  isOpen: boolean;
  closeModal: () => void;
  children: ReactNode;
  style?: Modal.Styles | undefined;
  label?: string;
}

const ModalComponent: React.FC<ModalProps> = ({
  isOpen,
  closeModal,
  children,
  style,
  label = "Project details",
}) => {
  // Hide background content from assistive technology while keeping the portal accessible.
  useEffect(() => {
    Modal.setAppElement("#portfolio-content");
  }, []);

  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      transform: "translate(-50%, -50%)",
      ...(style?.content ?? {}),
    },
    overlay: {
      backgroundColor: "rgba(104, 102, 102, 0.9)",
      zIndex: 1000,
      ...(style?.overlay ?? {}),
    },
  };

  return (
    <Modal contentLabel={label} isOpen={isOpen} onRequestClose={closeModal} style={customStyles}>
      {children}
    </Modal>
  );
};

export default ModalComponent;
