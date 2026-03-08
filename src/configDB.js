import  sqlite3  from  'sqlite3' 
import  {  open  }  from  'sqlite'


// Você precisaria importar/invocar isso em outro arquivo 

 export async  function  openDb() {
 const db = await open  ( { filename 
    : './database.db' , 
    driver : sqlite3.Database } );

    console.log('banco conectado com sucesso')

    return db;
}