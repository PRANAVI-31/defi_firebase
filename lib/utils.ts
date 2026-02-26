/**
 * Generates a fake Ethereum-like address for simulation purposes.
 */
export const generateFakeAddress = () => {
    const chars = '0123456789abcdef';
    let address = '0x';
    for (let i = 0; i < 40; i++) {
        address += chars[Math.floor(Math.random() * 16)];
    }
    return address;
};
