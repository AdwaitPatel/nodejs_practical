const http = require("http");
const fs = require("fs");
const os = require("os");

http.createServer((req, res) => {

	if (req.url === "/") {
		res.end("Server is running!!!");
	}

	else if (req.url === "/updateUser" && req.method === "GET") {
		fs.appendFileSync("visitors.log", new Date() + "\n");
		res.end("Log is updated");
	}

	else if (req.url === "/saveLog" && req.method === "GET") {
		res.end(fs.existsSync("visitors.log") ? fs.readFileSync("visitors.log", "utf-8") : "no file");
	}

	else if (req.url === "/backup" && req.method === "GET") {
		fs.writeFileSync("backup.log", fs.existsSync("visitors.log") ? fs.readFileSync("visitors.log") : "");
		res.end("log backup is done");
	}

	else if (req.url === "/clearLog") {
		fs.writeFileSync("visitors.log", "");
		res.end("user logs cleared")
	}

	else if (req.url === "/serverInfo") {
		res.end(JSON.stringify({
			cpu: os.cpus().length,
			mem: os.freemem()
		}));
	}

	else res.end("Route not found");

}).listen(3000, () => {
	console.log("Server is running on http://localhost:3000");
});