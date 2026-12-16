import React from "react";

import Link from "next/link";

import { DownloadLink, GitLink, WebLink } from "@/components/tiles/Links";
import { TileTag } from "@/components/tiles/Tags";
import { Tile, TRANSLUCENT } from "@/components/tiles/Tiles";
import DefaultWrapper from "@/components/wrappers/DefaultWrapper";
import { PageInfo, TileInfo } from "@/components/wrappers/Wrapper";
import { PageColor } from "@/lib/util/themes";
import { genPageTitle } from "@/lib/util/utils";

export default function PyCompile() {
    let pageInfo = new PageInfo(
        genPageTitle(__filename),
        "PyCompile",
        "A Python Source Code Compiler",
        { backgroundColor: PageColor.SUDO_TEAL },
        [TileTag.PERSONAL, TileTag.CPP, TileTag.PYTHON],
        <>
            <GitLink href={"https://github.com/matthew-pisano/pycompile"}>PyCompile</GitLink>
            <DownloadLink href={"https://github.com/matthew-pisano/pycompile/releases/latest"}>Download</DownloadLink>
            <WebLink href={"/works/writings/compiled-python"}>Writeup</WebLink>
        </>
    );

    return (
        <DefaultWrapper pageInfo={pageInfo}>
            <Tile
                tileInfo={
                    new TileInfo({
                        title: <h2>Overview</h2>,
                        thumbnail: "/media/image/pages/masm/assembly.png"
                    })
                }>
                <p>
                    PyCompile is an MLIR-based compiler for standard Python code. It takes in unmodified Python files
                    and compiles them directly into a system binary instead of needing to execute through an
                    interpreter. This results in faster execution time and allows for compile-time optimizations.
                    Importantly, this does not require a Python domain-specific language (DSL). PyCompile compiles a
                    subset of vanilla Python into a binary.
                </p>
            </Tile>
            <Tile
                tileInfo={
                    new TileInfo({
                        title: (
                            <>
                                See:{" "}
                                <Link href={"/works/writings/compiled-python"} target={"_blank"} rel="noreferrer">
                                    Turning Python Into a Compiled Language
                                </Link>{" "}
                                a more detailed and technical explanation of PyCompile.
                            </>
                        )
                    })
                }
                style={{ backgroundColor: TRANSLUCENT }}
            />
            <Tile
                tileInfo={
                    new TileInfo({
                        title: <h2>Implementation</h2>
                    })
                }>
                <p>
                    PyCompile is implemented as a multi-stage compiler. To avoid needing to reimplement and maintain a
                    Python syntax parser, this program reuses CPython 3.14's C++ bindings to read in source code as
                    Python bytecode. This saves on implementation and scope, but requires the reliance on bytecode,
                    which is technically an implementation detail of the interpreter. For this reason, PyCompile may not
                    work out-of-the-box on Python versions other than 3.14.
                </p>
                <p>
                    After the CPython interpreter parses Python source code into bytecode, it is then converted into
                    PyIR, a dialect of MLIR created for this project. This intermediate representation is abstracted
                    away from bytecode and is therefore less dependent on interpreter-level changes.
                </p>
                <p>
                    As a dialect of MLIR, it is fairly straightforward to lower further on the way to pure machine code.
                    First, it must be translated to LLVM IR before being routed to a machine-specific backend. This
                    lowering process requires manually specifying how to translate every PyIR operation into a
                    corresponding LLVM IR operation (or series of operations). Once the code has been fully lowered,
                    LLVM exposes an API for lowering it to architecture-dependent machine code.
                </p>
            </Tile>
            <Tile
                tileInfo={
                    new TileInfo({
                        title: <h2>Execution</h2>
                    })
                }>
                <p>
                    However, Python is a dynamically-typed language and MLIR expects its lowerings to be statically
                    typed. To bridge this gap, all of the types in PyIR are represented as generic objects with type
                    information attached to their values. Because type information is only carried by values at runtime,
                    we cannot just lower a statement like <code>2 + 2</code> to a literal add instruction. Instead, I
                    needed to implement a standard library which would recognize the type information stored in values
                    at runtime. This library also implements many of Python's builtin functions, all in C++. This
                    library is linked to the compiled Python executable at compile-time.
                </p>
                <p>
                    Python also relies on reference counting and garbage collection to manage memory. This
                    responsibility also falls onto the runtime library. Each Python object has an associated reference
                    count which is, for example, incremented upon assignment and decremented when going out of scope.
                    Without this explicit memory management, the compiled Python programs will leak memory whenever a
                    new object is allocated.
                </p>
            </Tile>
        </DefaultWrapper>
    );
}
