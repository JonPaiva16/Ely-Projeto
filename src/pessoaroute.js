const pessoaController = require ('./pessoaController'); 

module.exports = (app) => {
    app.post('/pessoa', pessoaController.post);
    app.put('/pessoa/:id', pessoaController.put);
    app.delete('/pessoa/:id', pessoaController.delete);
    app.get ('/pessoa', pessoaController.get);
    app.get ('/pessoa/:id', pessoaController.getById);

}