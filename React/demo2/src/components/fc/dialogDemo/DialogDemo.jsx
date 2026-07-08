import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material'
import { useState } from 'react';
function DialogDemoFC(){
    const[dialogFlag,setDialogFlag] = useState(false);
    const handleOk = ()=>{
        console.log('I am from handleOk()');
        setDialogFlag(false);
    }
    const handleCancel = ()=>{
        console.log('I am from handleCancel()');
        setDialogFlag(false);
    }
    return(
        <div>
            <h3>Dialog Demo</h3>
            <button onClick={()=>setDialogFlag(true)}>Show Dialog</button>
            <Dialog open={dialogFlag}>
                <DialogTitle>Hello Title</DialogTitle>
                <DialogContent>
                    <DialogContentText>Hello Text</DialogContentText>
                </DialogContent>
                <DialogActions>
                    <button onClick={handleOk}>OK</button>
                    <button onClick={handleCancel}>Cancel</button>
                </DialogActions>
            </Dialog>
        </div>
    )
}
export default DialogDemoFC; 