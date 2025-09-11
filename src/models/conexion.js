const {Sequelize} = require("sequelize")

const sequelize = new Sequelize('bd_productos','root', 'root1',{
    host: 'localhost',
    port: 3333,
    dialect: 'mysql'
})

async function funTestConexion(){
    try{
        await sequelize.authenticate();
        console.log('Conexion correcta con bd');
    } catch(error){
        console.log('ERROR', error);
    }
}

funTestConexion();
module.exports = sequelize;