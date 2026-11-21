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
                <p>
                    <code>drosophila_torch</code> builds and simulates a pure PyTorch model of the <i>Drosophila</i>{" "}
                    male central nervous system (MaleCNS) connectome. It utilizes the v1.0 connectome tables published
                    by Janelia, converts neuron annotations, neurotransmitter identities, connections, and soma
                    locations into tensors, and uses those tensors to run a leaky integrate-and-fire (LIF) network
                    simulation. The model also supports local spike-timing-dependent synaptic weight updates (STDP).
                </p>
                <p>
                    The connectome used by this project is based on data released in September 2026 for the <i>Cell</i>{" "}
                    paper{" "}
                    <Link href={"https://www.cell.com/cell/fulltext/S0092-8674(26)00942-6"}>
                        Sexual dimorphism in the complete Drosophila male central nervous system connectome
                    </Link>
                    . Specifically, it maps out and annotates a full neural connectome of a male{" "}
                    <i>Drosophila melanogaster</i>, a fruit fly. This includes the central brain region and nerve cord
                    for the insect, with many of the neurons annotated with their real neurotransmitters, synaptic
                    weights, and types.
                </p>
                <p>
                    While Python libraries exist for modeling neuron data automatically (for example <i>snnTorch</i>), I
                    wanted to create an implementation in pure PyTorch without any modeling-specific dependencies.
                    Implementing the whole simulation myself would help me to better learn about the function of both
                    biological and artificial neural networks.
                </p>
            </Tile>
            <Tile tileInfo={new TileInfo({ title: <h2>Modeling and Implementation</h2> })}>
                <p>
                    While the connectome data offers a wealth of information on the structure of a <i>Drosophila</i>
                    brain, it does not provide any information as to how it may be implemented. In order to see the
                    brain in action, it must be implemented through some type of artificial neural network (ANN). This
                    is the majority of what this project accomplishes.
                </p>
                <p>
                    One may assume that the most straightforward implementation would be through regular perceptron-like
                    artificial neurons, like any other deep neural network. There are a few issues with this, however.
                    Primarily, real neural connectomes are highly interconnected without the neat layer-ordering found
                    in traditional DNNs. Here, there is no clean hierarchy of input neurons, hidden layers, and output
                    neurons. Attempting to teach such a network with backpropagation would not be possible as there is
                    no clear structure as to the path gradients would need to flow.
                </p>
                <p>
                    Another reason to avoid a naive implementation was that I wanted to integrate an element of
                    biological plausibility into my model. Perceptron-like neurons only bear a passing resemblance to
                    biological neurons. While both fire based on a non-linear function of their inputs, this is where
                    the similarities end. These kinds of artificial neurons fire instantly without any refractory
                    period. the whole network effectively operates on one timestep per layer and is stateless between
                    inferences. Real neurons cannot exist in this simplified world. Time is continuous and the ions
                    coming from incoming synapses do not arrive all at once. Additionally, neurons leak out these ions
                    over time. The firing process is also not instant, taking time to propagate signals from presynaptic
                    dendrites to the axon terminals. I wanted this implementation to take these biological factors into
                    account.
                </p>
                <p>
                    There are many other artificial neuron implementations, other the perceptron. When planning my
                    implementation, I considered using the Hodgkin-Huxley or Izhikevich models initially, but decided
                    against it due to their complexity and complex learning schemes. Instead, I settled on leaky
                    integrate-and-fire (LIF) neurons for their balance between simplicity and biological plausibility.
                    These neurons work by modeling how charge accumulates and dissipates in neurons over time. They are
                    "leaky" since this charge dissipates from a neuron over time, even without firing. This
                    implementation follows both Dale's principle and use Hebbian learning. In other words, each neuron
                    delivers only excitatory or inhibitory signals and the connections used to transmit those signals
                    strengthen or weaken based on activation. To learn, the network uses spike-timing-dependent
                    plasticity. When the presynaptic neuron fires before the postsynaptic neuron, the connection
                    strengthens. When the postsynaptic neuron fires first, the connection weakens. This reinforces or
                    diminishes a directional activation dependency between two different neurons, allowing the network
                    to learn.
                </p>
            </Tile>
            <Tile tileInfo={new TileInfo({ title: <h2>Simulation Details</h2> })}>
                <p>
                    For simplicity and computational feasibility, this simulation runs at discrete timesteps of one
                    millisecond. This is long enough to allow for simulations to progress quickly, but short enough to
                    realistically model the delays across the synaptic gap and within the neurons themselves. The charge
                    leakage from each neuron is also parameterized, with the values I chose generally falling within
                    plausible ranges for <i>Drosophila</i> or insects more generally when fruit fly-specific data was
                    unavailable.
                </p>
                <p>
                    Like perceptron-based networks, LIF networks are inactive until some initial charge is introduced.
                    Initially, I only added charge into the network through pulsing sensory neurons. This charge would
                    only propagate through a portion of the network before dissipating. I later abandoned this "cold
                    start" approach in favor of randomly initializing neuron membrane voltages at the beginning of the
                    simulation. This kept the simulation much more active and allowed sensory input tp propagate
                    further. After execution, the state of the network can be saved to a PyTorch tensor and a graph of
                    neuron activations is shown.
                </p>
            </Tile>
        </DefaultWrapper>
    );
}
