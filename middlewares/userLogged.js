const userLogged = (req, res, next)=>{
    let isLogged = false;

    if (!isLogged){
        return res.status(401).json({'message': "Usuario no logeado"})
    }

    next()


}

module.exports = userLogged