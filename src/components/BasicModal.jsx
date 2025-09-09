import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  borderRadius: '10px',
  boxShadow: 24,
  p: 4,
};

export default function BasicModal(props) {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  let icon;
  let modalContent;
  let addModal;

  switch (props.IconType) {
    case 'edit':
      icon = <EditIcon className="edit-icon" />;
      modalContent = (
        <>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Editar Video
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Aquí puedes editar la información del video.
          </Typography>
        </>
      );
      break;

    case 'delete':
      icon = <DeleteIcon className="delete-icon" />;
      modalContent = (
        <>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Eliminar Video
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            ¿Estás seguro que deseas eliminar este video? Esta acción no se puede deshacer.
          </Typography>
        </>
      );
      break;

      case 'add':
      icon = <AddIcon className="add-icon" fontSize='large' alt="Icono de Agregar" />;
      addModal = true;
      modalContent = (
        <>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Agregar Nuevo Video
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Aquí puedes agregar un nuevo video a la plataforma.
          </Typography>
        </>
      );
      break;

    default:
      icon = null;
      modalContent = null;
  }

  return (
    <div className={addModal ? "modal-add" : ""}>
      <Button onClick={handleOpen}>{icon}</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          {modalContent}
        </Box>
      </Modal>
    </div>
  );
}
