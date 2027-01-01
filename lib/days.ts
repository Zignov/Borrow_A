// 2027-01-06, the way the database writes dates
export function toDay(date: Date) {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
}

// 6. 1. 2027
export function showDay(day: string) {
    return new Date(day).toLocaleDateString('sl-SI');
}

export function countDays(start: Date, end: Date) {
    const ms = new Date(toDay(end)).getTime() - new Date(toDay(start)).getTime();
    return ms / (24 * 60 * 60 * 1000) + 1;
}
