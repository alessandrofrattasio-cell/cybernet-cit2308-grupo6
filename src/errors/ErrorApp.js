class ErrorApp extends Error {
    constructor(mensaje, status) {
        super(mensaje);
        this.name = "ErrorApp";
        this.status = status;
    }
}

module.exports = ErrorApp;