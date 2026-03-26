


async function connect() {
    if (global.connection && global.connection.state !== 'disconnected')
        return global.connection;

    const mysql = require("mysql2/promise");
    const connection = await mysql.createConnection({
        host: '54.91.193.137',
        user: 'libertas',
        password: '123456',
        database: 'libertas5per'
    });

    console.log("Conectou no MySQL!");
    global.connection = connection;
    return connection;
}

exports.post = async (req, res, next) => {
    const conn = await connect();
    let { nome, telefone, email } = req.body;

    let sql = "INSERT INTO pessoa (nome, telefone, email) VALUES (?, ?, ?)";
    await conn.query(sql, [nome, telefone, email]);

    res.status(201).json({ Resultado: true });
};

exports.put = async (req, res, next) => {
    const conn = await connect();
    let id = req.params.id;
    let { nome, telefone, email } = req.body;

    let sql = "UPDATE pessoa SET nome = ?, telefone = ?, email = ? WHERE idpessoa = ?";
    await conn.query(sql, [nome, telefone, email, id]);

    res.status(200).json({ Resultado: true });
};

exports.delete = async (req, res, next) => {
    const conn = await connect();
    let id = req.params.id;

    let sql = "DELETE FROM pessoa WHERE idpessoa = ?";
    await conn.query(sql, [id]);

    res.status(200).json({ Resultado: true });
};

exports.get = async (req, res, next) => {
    const conn = await connect();
    const [rows] = await conn.query('SELECT * FROM pessoa;');
    res.status(200).json(rows);
};

exports.getById = async (req, res, next) => {
    let id = req.params.id;
    const conn = await connect();

    let sql = "SELECT * FROM pessoa WHERE idpessoa = ?";
    const [rows] = await conn.query(sql, [id]);

    if (rows.length > 0) {
        res.status(200).json(rows[0]);
    } else {
        res.status(404).json({ resultado: false });
    }
};