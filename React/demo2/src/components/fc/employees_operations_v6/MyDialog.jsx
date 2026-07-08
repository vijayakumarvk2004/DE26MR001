import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";


function MyDialog(props){
    return (
        <Dialog open={props.dialogFlag}>
            <DialogTitle>Employee Delete Caution!</DialogTitle>
            <DialogContent>
                <DialogContentText>Are you sure? Do you really want to delete this Employee</DialogContentText>
            </DialogContent>
            <DialogActions>
                <button  className="btn btn-danger"
                    onClick={props.handleOk}>Ok</button>
                <button className="btn btn-primary"
                    onClick={props.handleCancel}>Cancel</button>
            </DialogActions>
        </Dialog>
    )
}

export default MyDialog;