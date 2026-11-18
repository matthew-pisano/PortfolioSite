import React from "react";

import Link from "next/link";

import { GitLink, WebLink } from "@/components/tiles/Links";
import { TileTag } from "@/components/tiles/Tags";
import { Tile } from "@/components/tiles/Tiles";
import DefaultWrapper from "@/components/wrappers/DefaultWrapper";
import { PageInfo, TileInfo } from "@/components/wrappers/Wrapper";
import { PageColor } from "@/lib/util/themes";
import { genPageTitle } from "@/lib/util/utils";

export default function DrosophilaTorch() {
    let pageInfo = new PageInfo(
        genPageTitle(__filename),
        "Drosophila Torch",
        "An Implementation of a Drosophila Connectome in PyTorch using a LIF Network",
        { backgroundColor: PageColor.SUDO_TEAL },
        [TileTag.PERSONAL, TileTag.AI, TileTag.PYTHON],
        <>
            <GitLink href={"https://github.com/matthew-pisano/drosophila-torch"}>drosophila-torch</GitLink>
        </>
    );
    return (
        <DefaultWrapper pageInfo={pageInfo}>
            <Tile tileInfo={new TileInfo({ title: <h2>Overview</h2> })}>
                <p></p>
            </Tile>
        </DefaultWrapper>
    );
}
