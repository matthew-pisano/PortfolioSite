import React from "react";

import { DownloadLink, GitLink } from "@/components/tiles/Links";
import { TileTag } from "@/components/tiles/Tags";
import { Tile } from "@/components/tiles/Tiles";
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
            <DownloadLink href={"https://github.com/matthew-pisano/pycompile/releases/latest"}>
                Download PyCompile
            </DownloadLink>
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
                <p></p>
            </Tile>
        </DefaultWrapper>
    );
}
