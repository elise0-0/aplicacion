exports.getAllUsers = (req, res)=>{
    console.log('Accediendo a todos los usuarios')
}


exports.getUser = (req, res)=>{
    console.log(req.query.enabled)
    console.log('Accediendo a todos los usuarios' + req.params.id)
}


exports.createUser = (req, res)=>{
    let data = req.body
    const {name, lastname, email, phone}= data
    console.log(name,lastname, email, phone)

}

exports.updateUser = (req, res)=>{
    let data = req.body
    const {name, lastname, email, phone}= data
    console.log(name,lastname, email, phone)

    
}

exports.deleteUser = (req, res)=>{

    const {name, lastname, email, phone}= data
   


}