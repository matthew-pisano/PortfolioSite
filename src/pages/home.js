// noinspection JSAnnotator

import React from "react";

import Link from "next/link";

import { GitLink, TileLink, WebLink } from "@/components/tiles/Links";
import { TileTag } from "@/components/tiles/Tags";
import { SectionTile, Tile } from "@/components/tiles/Tiles";
import DefaultWrapper from "@/components/wrappers/DefaultWrapper";
import { PageInfo, TileInfo } from "@/components/wrappers/Wrapper";
import { PageColor } from "@/lib/util/themes";
import { Constants } from "@/lib/util/utils";

export default function Home() {
    let pageInfo = new PageInfo(
        "home",
        "Matthew Pisano",
        "Artificial Intelligence Alignment Researcher and Software Engineer",
        { backgroundColor: PageColor.SINGULARITY_BLUE },
        [],
        <>
            <GitLink href={"https://github.com/matthew-pisano/"}>GitHub</GitLink>
            <TileLink href={Constants.cvUrl}>Curriculum Vitae</TileLink>
            <WebLink href={"https://www.linkedin.com/in/matthew-pisano"}>LinkedIn</WebLink>
            <WebLink href={"https://orcid.org/0009-0001-5714-3585"}>Orcid</WebLink>
        </>
    );
    return (
        <DefaultWrapper pageInfo={pageInfo}>
            <Tile
                tileInfo={
                    new TileInfo({
                        title: <h3>Welcome</h3>
                    })
                }>
                This website serves as a repository for my research, projects, experience, and writings. For a more
                formal and detailed introduction to me, please visit the <Link href="/about">about</Link> page. For some
                more information on the site itself and it's interactive features, see the{" "}
                <Link href="/help">help</Link> page. My <Link href="/works/lectures">lectures & presentations</Link>,{" "}
                <Link href="/works/writings">writings & essays</Link>, and projects can be found within the menu to the
                left. To see what I consider my most notable research and projects, see the remainder of this page.
            </Tile>
            <SectionTile tileInfo={new TileInfo({ title: <>Featured Research</> })} />
            <Tile
                tileInfo={
                    new TileInfo({
                        title: <>Bergeron</>,
                        thumbnail: "/media/image/pages/bergeron/bergeron.png",
                        tags: [TileTag.RESEARCH, TileTag.ACADEMIC, TileTag.AI, TileTag.ALIGNMENT, TileTag.PYTHON],
                        links: (
                            <>
                                <GitLink href={"https://github.com/matthew-pisano/Bergeron"}>Bergeron</GitLink>
                                <TileLink href={"https://arxiv.org/abs/2312.00029"}>Research Paper</TileLink>
                            </>
                        ),
                        titleLink: "research/bergeron"
                    })
                }>
                <p>
                    <i>Bergeron</i> is a framework that protects models against both natural language adversarial
                    attacks and its own bias toward mis-alignment. This is done through the usage of a secondary model
                    that judges the prompts to and responses from that primary model. This leaves the primary model and
                    the end user less exposed to potential threats.
                </p>
                <p>
                    This can be thought of as attaching a conscience to these models to help guide them toward aligned
                    responses.
                </p>
            </Tile>

            <Tile
                tileInfo={
                    new TileInfo({
                        title: <>Moral High Ground</>,
                        thumbnail: "/media/image/pages/moral-high-ground/tw-llm.png",
                        tags: [TileTag.RESEARCH, TileTag.AI, TileTag.ALIGNMENT, TileTag.PYTHON],
                        titleLink: "research/highGround"
                    })
                }>
                <p>
                    As part of my employment with <i>IBM Research</i>, this research aims to better instill moral values
                    and principles into LLMs through the usage of text-based games. Here, we develop a benchmark of
                    these games in conversational format that run using <i>Microsoft's</i> TextWorld environment. We use
                    both fine-tuning and instruction-tuning methods to use these games to improve the moral reasoning
                    abilities of several LLMs.
                </p>
            </Tile>

            <Tile
                tileInfo={
                    new TileInfo({
                        title: <>On Picard Groups and Jacobians of Directed Graphs</>,
                        thumbnail: "/media/image/pages/chip-firing/chipfiring.png",
                        tags: [TileTag.RESEARCH, TileTag.ACADEMIC, TileTag.MATH, TileTag.PYTHON],
                        links: (
                            <>
                                <GitLink href={"https://github.com/matthew-pisano/ChipFiring"}>Chip Firing</GitLink>
                                <TileLink href={"https://www.sciencedirect.com/science/article/pii/S0024379525000771"}>
                                    Research Paper
                                </TileLink>
                            </>
                        ),
                        titleLink: "research/chipFiring"
                    })
                }>
                <p>
                    This research was performed by myself, an advisor at <i>SUNY New Paltz</i>, and one of his
                    colleagues. In this research, we focused on the study of Chip-Firing games and how different
                    combinations of directed and undirected edges affect its winning strategies. This falls primarily
                    within the fields of linear algebra, graph theory, and combinatorics.
                </p>
                <p>
                    This paper was accepted into the Joint Mathematics Meetings 2023 and published in the journal{" "}
                    <a
                        href="https://www.sciencedirect.com/science/article/pii/S0024379525000771"
                        target="_blank"
                        rel="noopener noreferrer">
                        <i>Linear Algebra and its Applications</i>
                    </a>
                    , Volume 711, Pages 180-211 on April 15th 2025.
                </p>
            </Tile>

            <Tile
                tileInfo={
                    new TileInfo({
                        title: <>PredictChain</>,
                        thumbnail: "/media/image/pages/predict-chain/predictChain.png",
                        tags: [TileTag.RESEARCH, TileTag.ACADEMIC, TileTag.AI, TileTag.PYTHON, TileTag.HACKATHON],
                        links: (
                            <>
                                <GitLink href={"https://github.com/predict-chain/predict-chain"}>PredictChain</GitLink>
                                <TileLink href={"https://arxiv.org/abs/2307.15168"}>Research Paper</TileLink>
                            </>
                        ),
                        titleLink: "research/predictChain"
                    })
                }>
                <p>
                    <i>PredictChain</i> is a decentralized artificial intelligence marketplace. It utilizes the Algorand
                    blockchain to allow users to host instances of this marketplace, with the goal of more freely
                    distributing AI models, data, and compute among all users. Won 1st place in the 2023 Mega-Ace
                    hackathon.
                </p>
            </Tile>

            <Tile
                tileInfo={
                    new TileInfo({
                        title: <>Homophone Decoding & Speech Based Emotion Detection</>,
                        tags: [TileTag.RESEARCH, TileTag.ACADEMIC, TileTag.AI, TileTag.PYTHON],
                        links: (
                            <>
                                <GitLink href={"https://github.com/AIRC-ASR/AIRC-ASR-Experimental"}>AIRC ASR</GitLink>
                                <TileLink href={"/media/documents/presentations/Homophone+Decoding.pdf"}>
                                    Slides
                                </TileLink>
                            </>
                        )
                    })
                }>
                <p>
                    This study, commissioned as a part of an RPI-IBM collaboration focused on developing an automatic
                    speech recognition (ASR) model with better accuracy on homophones; words that sound similar, but
                    have different meanings. These could either be true homophones, or false homophones that merely
                    sound similar to the ground-truth words. Our techniques involved using corrector large language
                    models to help the composite model generate more context-sensitive predictions and fine-tuning on
                    hard datasets that contained noisy samples and frequent use of homophones.
                </p>
            </Tile>

            <SectionTile tileInfo={new TileInfo({ title: <>Featured Projects</> })} />

            <Tile
                tileInfo={
                    new TileInfo({
                        title: <>PyCompile</>,
                        thumbnail: "/media/image/pages/pycompile/pycompile.png",
                        tags: [TileTag.PERSONAL, TileTag.CPP, TileTag.PYTHON],
                        links: (
                            <>
                                <GitLink href={"https://github.com/matthew-pisano/pycompile"}>PyCompile</GitLink>
                            </>
                        ),
                        titleLink: "personal/pycompile"
                    })
                }>
                <p>
                    <i>PyCompile</i> is an MLIR-based compiler for standard Python code. It accepts unmodified Python
                    files and compiles them directly into a system executable instead of executing them through an
                    interpreter. This results in faster execution and enables compile-time optimizations. Importantly,
                    this does not require a Python domain-specific language (DSL). PyCompile compiles a subset of
                    standard Python into an executable.
                </p>
            </Tile>

            <Tile
                tileInfo={
                    new TileInfo({
                        title: <>Masm</>,
                        thumbnail: "/media/image/pages/masm/assembly.png",
                        tags: [TileTag.PERSONAL, TileTag.CPP, TileTag.ASSEMBLY, TileTag.PYTHON],
                        links: (
                            <>
                                <GitLink href={"https://github.com/matthew-pisano/masm"}>Masm</GitLink>
                            </>
                        ),
                        titleLink: "personal/masm"
                    })
                }>
                <p>
                    <i>Masm</i> is an assembler and interpreter for MIPS assembly programs. Written in C++, it is able
                    to quickly parse, assemble, and execute even complex MIPS programs. Masm takes in one or more
                    assembly source code files, processes the instructions within the code, transforms them into
                    executable MIPS machine code, and executes the program on a virtual CPU. Additionally, it handles
                    both input and output through a standard console interface, so it can integrate into shell
                    pipelines.
                </p>
            </Tile>

            <Tile
                tileInfo={
                    new TileInfo({
                        title: <>Drosophila Torch</>,
                        thumbnail: "/media/image/pages/drosophila-torch/connectome.png",
                        tags: [TileTag.PERSONAL, TileTag.AI, TileTag.PYTHON],
                        links: (
                            <>
                                <GitLink href={"https://github.com/matthew-pisano/drosophila-torch"}>
                                    drosophila-torch
                                </GitLink>
                            </>
                        ),
                        titleLink: "personal/drosophila-torch"
                    })
                }>
                <p>
                    <code>drosophila_torch</code> builds and simulates a pure PyTorch model of the <i>Drosophila</i>{" "}
                    male central nervous system (MaleCNS) connectome. It utilizes the v1.0 connectome tables published
                    by Janelia, converts neuron annotations, neurotransmitter identities, connections, and soma
                    locations into tensors, and uses those tensors to run a leaky integrate-and-fire (LIF) network
                    simulation. The model also supports local spike-timing-dependent synaptic weight updates (STDP).
                </p>
            </Tile>

            <Tile
                tileInfo={
                    new TileInfo({
                        title: <>Universal Models</>,
                        tags: [TileTag.PERSONAL, TileTag.AI, TileTag.PYTHON],
                        links: (
                            <>
                                <GitLink href={"https://github.com/matthew-pisano/UniversalModels"}>
                                    UniversalModels
                                </GitLink>
                                <WebLink href={"https://pypi.org/project/universalmodels/"}>PyPi Project</WebLink>
                            </>
                        ),
                        titleLink: "personal/universal-models"
                    })
                }>
                <p>
                    The <i>Universal Models</i> library serves as an adapter between Hugging Face Transformers and
                    several other APIs. All models from these different sources can be instantiated and interacted with
                    in the same way as regular, local <i>Transformers</i> models. This allows for the easy integration
                    of these models into projects that need generation from models from different sources.
                </p>
            </Tile>

            <Tile
                tileInfo={
                    new TileInfo({
                        title: <>Manifest Destiny</>,
                        thumbnail: "/media/image/pages/manifest-destiny/1763-timelapse.gif",
                        tags: [TileTag.ACADEMIC, TileTag.C, TileTag.CUDA, TileTag.COLLAB],
                        links: (
                            <>
                                <GitLink href={"https://github.com/matthew-pisano/ManifestDestiny"}>
                                    ManifestDestiny
                                </GitLink>
                                <TileLink
                                    href={
                                        "https://github.com/matthew-pisano/ManifestDestiny/blob/master/docs/manifest-destiny-report.pdf"
                                    }>
                                    Research Paper
                                </TileLink>
                            </>
                        ),
                        titleLink: "school/destiny"
                    })
                }>
                <p>
                    A highly parallelized population growth simulator. It is based on a cellular automata model of the
                    United States during its period of rapid Westward expansion from 1763 to 1863.
                </p>
            </Tile>

            <Tile
                tileInfo={
                    new TileInfo({
                        title: <>Image-Crypt</>,
                        thumbnail: "/media/image/pages/image-crypt/secret-message.png",
                        tags: [TileTag.PERSONAL, TileTag.CPP],
                        links: (
                            <>
                                <GitLink href={"https://github.com/matthew-pisano/ImageCrypt"}>ImageCrypt</GitLink>
                            </>
                        ),
                        titleLink: "personal/image-crypt"
                    })
                }>
                <p>
                    An image-based document encoder and decoder that stores text within an image using small amounts of
                    noise.
                </p>
            </Tile>

            <Tile
                tileInfo={
                    new TileInfo({
                        title: <>Simplex</>,
                        thumbnail: "/media/image/pages/simplex/simplexCode.jpg",
                        tags: [TileTag.PERSONAL, TileTag.JAVA, TileTag.ANDROID],
                        links: (
                            <>
                                <GitLink href={"https://github.com/matthew-pisano/SimplexIDE"}>Simplex</GitLink>
                            </>
                        ),
                        titleLink: "personal/simplex"
                    })
                }>
                <p>A math-oriented interpreted scripting language built in Java.</p>
                <p>
                    Simplex's focus is on mathematical and scientific calculations as it offers built-in matrix
                    operations (multiplication, determinants, etc.) as well as many scientific and fundamental
                    constants.
                </p>
                <p>
                    Simplex also features an IDE to both help programming and educate users on how programming languages
                    work.
                </p>
            </Tile>
        </DefaultWrapper>
    );
}
