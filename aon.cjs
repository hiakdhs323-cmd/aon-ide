#!/usr/bin/env node
"use strict";

const { spawnSync } = require("node:child_process");
const path = require("node:path");
const fs = require("node:fs");

const bootstrap = `
import importlib.machinery as machinery
import os
import runpy
import sys

loader = machinery.FileFinder.path_hook(
    (machinery.ExtensionFileLoader, machinery.EXTENSION_SUFFIXES),
    (machinery.SourceFileLoader, [*machinery.SOURCE_SUFFIXES, '.aon']),
    (machinery.SourcelessFileLoader, machinery.BYTECODE_SUFFIXES),
)
sys.path_hooks.insert(0, loader)
sys.path_importer_cache.clear()
sys.argv = sys.argv[1:]
sys.path[0] = os.path.dirname(os.path.realpath(sys.argv[0]))
runpy.run_path(sys.argv[0], run_name='__main__')
`;

function findPython() {
  if (process.env.AON_PYTHON) return [process.env.AON_PYTHON];
  const candidates = process.platform === "win32"
    ? [["py", "-3"], ["python"]] : [["python3"], ["python"]];
  return candidates.find(([command, ...options]) => {
    const result = spawnSync(command, [...options, "-c", "import sys; raise SystemExit(sys.version_info.major != 3)"], { stdio: "ignore", windowsHide: true });
    return result.status === 0;
  });
}

function main([command, ...args]) {
  if (!command || command === "--help" || command === "-h") {
    console.log(`아온 / Aon\n\n  node aon.cjs run file.aon [args...]\n  node aon.cjs file.aon [args...]\n  node aon.cjs deps install PACKAGE\n  node aon.cjs test\n  node aon.cjs --version`);
    return 0;
  }
  const interpreter = findPython();
  if (!interpreter) throw new Error("Python 3을 설치하거나 AON_PYTHON에 실행 파일 경로를 지정하세요.");
  const [python, ...prefix] = interpreter;
  let options;
  if (command === "--version") options = ["--version"];
  else if (command === "deps") {
    if (!args.length) throw new Error("사용법 / Usage: node aon.cjs deps install PACKAGE");
    options = ["-m", "pip", ...args];
  } else if (command === "test") {
    options = ["-c", bootstrap, path.join(__dirname, "compatibility.aon")];
  } else {
    const [file, ...scriptArgs] = command === "run" ? args : [command, ...args];
    if (!file || !['.aon', '.py'].includes(path.extname(file).toLowerCase()) || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
      throw new Error("실행할 .aon 또는 .py 파일을 지정하세요. / Specify an existing .aon or .py file.");
    }
    options = ["-c", bootstrap, path.resolve(file), ...scriptArgs];
  }

  const result = spawnSync(python, [...prefix, ...options], { stdio: "inherit", env: { ...process.env, PYTHONUTF8: "1" } });
  if (result.error) throw result.error;
  return result.status ?? 1;
}

try { process.exitCode = main(process.argv.slice(2)); }
catch (error) { console.error(error.message); process.exitCode = 1; }
