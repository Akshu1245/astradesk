"""Builds kernel/freefall_grounding.ipynb from src/. Run: python3 -I build_notebook.py"""
import json, os, ast
HERE = os.path.dirname(os.path.abspath(__file__))
order = ["00_intro.md", "01_config.py", "02_install.py", "03_helpers.py", "04_state.py", "05_licences.py",
         "06_data.py", "07_model.py", "08_train.py", "09_export.py", "10_bench.py", "11_run.py", "12_report.py"]
cells = []
for name in order:
    text = open(os.path.join(HERE, "src", name)).read().rstrip() + "\n"
    if name.endswith(".md"):
        cells.append({"cell_type": "markdown", "metadata": {}, "source": text.splitlines(True)})
    else:
        ast.parse(text)
        cells.append({"cell_type": "code", "metadata": {}, "execution_count": None, "outputs": [], "source": text.splitlines(True)})
nb = {"nbformat": 4, "nbformat_minor": 5, "cells": cells,
      "metadata": {"kernelspec": {"name": "python3", "display_name": "Python 3", "language": "python"},
                   "language_info": {"name": "python"}}}
import copy
for folder, mode in [("kernel", "smoke"), ("kernel-full", "full")]:
    nb2 = copy.deepcopy(nb)
    cfg = nb2["cells"][1]
    src = "".join(cfg["source"]).replace('RUN_MODE = "smoke"', f'RUN_MODE = "{mode}"')
    assert f'RUN_MODE = "{mode}"' in src
    cfg["source"] = src.splitlines(True)
    os.makedirs(os.path.join(HERE, folder), exist_ok=True)
    json.dump(nb2, open(os.path.join(HERE, folder, "freefall_grounding.ipynb"), "w"), indent=1)
# whole notebook must parse as one program too (catches cross-cell syntax slips)
ast.parse("\n".join("".join(c["source"]) for c in cells if c["cell_type"] == "code"))
print("built", len(cells), "cells")
