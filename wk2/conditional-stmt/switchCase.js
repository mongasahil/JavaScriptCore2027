let browser = "";

switch (browser) {
  case "chrome":
    console.log(`>> Running Chrome Browser ... `);
    break;

  case "firefox":
    console.log(`>> Running firefox ... `);
    break;

  case "edge":
    console.log(`>> Running edge browser ... `);
    break;

  default:
    console.log(`No valid browser: ${browser} is provided`);
    break;
}
