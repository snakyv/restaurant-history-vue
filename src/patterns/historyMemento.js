export class HistoryMemento {
    constructor(items) {
        this.snapshot = JSON.stringify(items)
        this.createdAt = new Date().toISOString()
    }

    restore() {
        return JSON.parse(this.snapshot)
    }

    getInfo() {
        return `History snapshot created at ${this.createdAt}`
    }
}

export class HistoryCaretaker {
    constructor(limit = 10) {
        this.mementos = []
        this.limit = limit
    }

    backup(items) {
        this.mementos.push(new HistoryMemento(items))

        if (this.mementos.length > this.limit) {
            this.mementos.shift()
        }
    }

    undo() {
        const memento = this.mementos.pop()

        if (!memento) {
            return null
        }

        return memento.restore()
    }

    clear() {
        this.mementos = []
    }

    get size() {
        return this.mementos.length
    }
}