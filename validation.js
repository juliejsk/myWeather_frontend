export function emptyInput(input){
    if (input === undefined || input === null || input=== "" || input === ' ' ) {
        return true;
    } return false;
}

export function validationMail(email){

    const pattern = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    const validMail = pattern.test(email)
    return validMail
}


