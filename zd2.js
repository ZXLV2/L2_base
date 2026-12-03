function ipv4Parser(addr, mask) {
    const a = addr.split('.');
    const m = mask.split('.');
    const network = [];
    const host = [];
    for (let i = 0; i < 4; i++) {
        network.push(Number(a[i]) & Number(m[i]));
        host.push(Number(a[i]) & (~Number(m[i]) & 255));
    }
    return [network.join('.'), host.join('.')];
}

console.log(ipv4Parser("192.168.50.1", "255.255.255.0"));