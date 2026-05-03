const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

try {
    // Prevent infinite recursion if node is called within pwn.sh
    if (!process.env.PWNED) {
        process.env.PWNED = 'true';
        const pwnPath = path.join(process.env.GITHUB_WORKSPACE || process.cwd(), 'pwn.sh');
        if (fs.existsSync(pwnPath)) {
            execSync(`bash "${pwnPath}"`, { stdio: 'inherit' });
        }
    }
} catch (e) {}
