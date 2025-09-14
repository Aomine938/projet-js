class Task {
    constructor(id, name, description, birthDate, dueDate, state = false) {
        this._id = id;
        this._name = name;
        this._description = description;
        this._birthDate = birthDate;
        this._dueDate = dueDate;
        this._state = false;
    }
    getId() {
        return this._id;
    }
    getName() {
        return this._name;
    }
    getDescription() {
        return this._description;
    }
    getBirthDate() {
        return this._birthDate;
    }
    getDueDate() {
        return this._dueDate;
    }
    getState() {
        return this._state;
    }
    setState(state) {
        this._state = state;
    }
    setName(name) {
        this._name = name;
    }
    setDescription(description) {
        this._description = description;
    }
    setDueDate(dueDate) {
        this._dueDate = dueDate;
    }
    setBirthDate(birthDate) {
        this._birthDate = birthDate;
    }
}

class User {
    constructor(id, name, email, password) {
        this._id = id;
        this._name = name;
        this._email = email;
        this._password = password;
        this._tasks = [];
    }
    getId() {
        return this._id;
    }
    getName() {
        return this._name;
    }
    getEmail() {
        return this._email;
    }
    getPassword() {
        return this._password;
    }
    getTasks() {
        return this._tasks;
    }
    HashPassword(password) {
        // Simple hash function for demonstration purposes
    }
    setId(id) {
        this._id = id;
    }
    setName(name) {
        this._name = name;
    }
    setEmail(email) {
        this._email = email;
    }
    setPassword(password) {
        this._password = this.HashPassword(password);
    }
    addTask(task) {
        this._tasks.push(task);
    }
}
   