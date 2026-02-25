export function getRandomDate(country: string) {
    const today = new Date();

    const start = new Date(today);
    start.setMonth(start.getMonth() - 3);

    const end = new Date(today);
    end.setMonth(end.getMonth());

    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    if (country === "UK") {
        return `${month}/${day}/${year}`;
    }

    return `${day}/${month}/${year}`;
}
export function getPastRandomDate(country: string = "IT", monthsAgo: number = 4) {
    const today = new Date();

   const targetMonth = new Date(today);
    targetMonth.setMonth(targetMonth.getMonth() - monthsAgo);
    targetMonth.setDate(1);

    const start = new Date(targetMonth);
    const end = new Date(targetMonth.getFullYear(), targetMonth.getMonth() + 1, 0);

    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    if (country === "UK") {
        return `${month}/${day}/${year}`; 
    }

    return `${day}/${month}/${year}`; 
}
export function getRandomString(length: number = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

export function getRandomNumber(min: number = 10, max: number = 70): string {
    const num = Math.floor(Math.random() * (max - min + 1)) + min;
    return num.toString();
}