import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const NetworkGraph = () => {
    const svgRef = useRef();

    useEffect(() => {
        const width = 800;
        const height = 600;

        // Sample network data
        const nodes = [
            { id: 'target1', name: 'الهدف الرئيسي', type: 'primary' },
            { id: 'contact1', name: 'جهة اتصال 1', type: 'contact' },
            { id: 'contact2', name: 'جهة اتصال 2', type: 'contact' },
            { id: 'contact3', name: 'جهة اتصال 3', type: 'contact' },
            { id: 'social1', name: 'حساب اجتماعي 1', type: 'social' },
            { id: 'social2', name: 'حساب اجتماعي 2', type: 'social' },
        ];

        const links = [
            { source: 'target1', target: 'contact1', strength: 'strong' },
            { source: 'target1', target: 'contact2', strength: 'medium' },
            { source: 'target1', target: 'contact3', strength: 'weak' },
            { source: 'contact1', target: 'social1', strength: 'medium' },
            { source: 'contact2', target: 'social2', strength: 'medium' },
        ];

        // Clear previous content
        d3.select(svgRef.current).selectAll('*').remove();

        const svg = d3.select(svgRef.current)
            .attr('width', width)
            .attr('height', height)
            .attr('viewBox', [0, 0, width, height]);

        // Create force simulation
        const simulation = d3.forceSimulation(nodes)
            .force('link', d3.forceLink(links).id(d => d.id).distance(150))
            .force('charge', d3.forceManyBody().strength(-400))
            .force('center', d3.forceCenter(width / 2, height / 2));

        // Create links
        const link = svg.append('g')
            .selectAll('line')
            .data(links)
            .join('line')
            .attr('class', d => `link ${d.strength}`)
            .attr('stroke-width', d => d.strength === 'strong' ? 3 : d.strength === 'medium' ? 2 : 1);

        // Create nodes
        const node = svg.append('g')
            .selectAll('g')
            .data(nodes)
            .join('g')
            .attr('class', 'node')
            .call(drag(simulation));

        node.append('circle')
            .attr('r', d => d.type === 'primary' ? 20 : 12)
            .attr('class', d => `node-circle ${d.type}`);

        node.append('text')
            .text(d => d.name)
            .attr('x', 0)
            .attr('y', 30)
            .attr('text-anchor', 'middle')
            .attr('class', 'node-label');

        // Update positions on tick
        simulation.on('tick', () => {
            link
                .attr('x1', d => d.source.x)
                .attr('y1', d => d.source.y)
                .attr('x2', d => d.target.x)
                .attr('y2', d => d.target.y);

            node.attr('transform', d => `translate(${d.x},${d.y})`);
        });

        // Drag behavior
        function drag(simulation) {
            function dragstarted(event) {
                if (!event.active) simulation.alphaTarget(0.3).restart();
                event.subject.fx = event.subject.x;
                event.subject.fy = event.subject.y;
            }

            function dragged(event) {
                event.subject.fx = event.x;
                event.subject.fy = event.y;
            }

            function dragended(event) {
                if (!event.active) simulation.alphaTarget(0);
                event.subject.fx = null;
                event.subject.fy = null;
            }

            return d3.drag()
                .on('start', dragstarted)
                .on('drag', dragged)
                .on('end', dragended);
        }

        return () => {
            simulation.stop();
        };
    }, []);

    return (
        <div className="network-graph">
            <div className="graph-header">
                <h2>شبكة العلاقات</h2>
                <p>تصور العلاقات بين الأهداف وجهات الاتصال</p>
            </div>
            <svg ref={svgRef} className="graph-svg"></svg>
            <div className="graph-legend">
                <div className="legend-item">
                    <span className="legend-circle primary"></span>
                    <span>هدف رئيسي</span>
                </div>
                <div className="legend-item">
                    <span className="legend-circle contact"></span>
                    <span>جهة اتصال</span>
                </div>
                <div className="legend-item">
                    <span className="legend-circle social"></span>
                    <span>حساب اجتماعي</span>
                </div>
            </div>
        </div>
    );
};

export default NetworkGraph;
