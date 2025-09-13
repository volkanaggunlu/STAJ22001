const autocannon = require('autocannon');
const fs = require('fs');

// Configuration object for the stress test
const config = {
    title: 'Next.js App Stress Test',
    url: 'http://www.emresafacelik.com',
    connections: 100, // Number of concurrent connections
    duration: 30, // Test duration in seconds
    amount: 1000, // Number of requests to make
    requests: [
        {
            method: 'GET',
            path: '/' // Add more paths as needed
        },
        {
            method: 'GET',
            path: '/urunler/ahtapot-ayhan' // Example API endpoint
        },
        {
            method: 'GET',
            path: '/cart' // Example API endpoint
        }
    ]
};

// Custom hooks for tracking metrics
const trackLatency = [];
const trackRequests = [];
const trackErrors = [];

// Create instance
const instance = autocannon(config, (err, result) => {
    if (err) {
        console.error('Error running stress test:', err);
        return;
    }

    // Save results to file
    const report = {
        timestamp: new Date().toISOString(),
        summary: {
            totalRequests: result.requests.total,
            totalErrors: result.errors,
            avgLatency: result.latency.average,
            maxLatency: result.latency.max,
            requestsPerSecond: result.requests.average,
            throughput: result.throughput.average
        },
        detailed: {
            latencyData: trackLatency,
            requestData: trackRequests,
            errorData: trackErrors
        }
    };

    fs.writeFileSync(
        `stress-test-report-${new Date().toISOString()}.json`,
        JSON.stringify(report, null, 2)
    );

    console.log('\nTest completed! Summary:');
    console.log(`Total Requests: ${result.requests.total}`);
    console.log(`Requests/sec: ${result.requests.average}`);
    console.log(`Average Latency: ${result.latency.average}ms`);
    console.log(`Max Latency: ${result.latency.max}ms`);
    console.log(`Total Errors: ${result.errors}`);
});

// Track metrics during the test
instance.on('response', (client, statusCode, resBytes, responseTime) => {
    trackLatency.push({ timestamp: Date.now(), latency: responseTime });
    trackRequests.push({ timestamp: Date.now(), statusCode, bytes: resBytes });
});

instance.on('error', (error) => {
    trackErrors.push({ timestamp: Date.now(), error: error.message });
});

// Track progress
autocannon.track(instance, { renderProgressBar: true });