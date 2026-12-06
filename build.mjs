import fs from "node:fs";
import * as esbuild from "esbuild";

const sharedOptions = {
	entryPoints: ["src/index.jsx"],
	bundle: true,
	minify: true,
	external: ["react", "prop-types"], // Peer dependencies
	loader: { ".jsx": "jsx" },
	jsx: "automatic",
};

async function build() {
	// Build CommonJS
	await esbuild.build({
		...sharedOptions,
		outfile: "build/index.js",
		format: "cjs",
	});

	// Build ES Modules
	await esbuild.build({
		...sharedOptions,
		outfile: "build/index.esm.js",
		format: "esm",
	});

	// Copy TypeScript declarations
	fs.copyFileSync("src/index.d.ts", "build/index.d.ts");

	// Build demo page
	await esbuild.build({
		...sharedOptions,
		entryPoints: ["src/demo.jsx"],
		external: ["react", "react-dom", "prop-types"],
		outfile: "demo.js",
		format: "esm",
	});

	console.log("Build complete!");
}

build().catch(() => process.exit(1));
