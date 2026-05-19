exports.getAllUsers = (req, res)=>{
    res.status(200).send('Accediendo a todos los usuarios')
}


exports.getUser = (req, res)=>{
    console.log(req.query.enabled)
    res.status(200).send('Accediendo a todos los usuarios ' + req.params.id)
}


exports.createUser = (req, res)=>{
    let data = req.body
    const {name, lastname, email, phone}= data
    console.log(name,lastname, email, phone) 
    res.status(201).send('Usuario Refistrado')

}

exports.updateUser = (req, res)=>{
    let data = req.body
    const {name, lastname, email, phone}= data
    console.log(name,lastname, email, phone)
    res.status(201).send('Usuario Modificado')

    
}

exports.deleteUser = (req, res)=>{

    console.log(req.params.id)
    res.status(201).send('Usuario Eliminado')
   


}