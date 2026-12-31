export type ProjectDetails = {
    title: string; // Same title as in projects, config/site.ts
    problem: string;
    built: string[];
    diagram: { name: string; text: string }[][]; // Columns, from left to right
    screens: { image: string; title: string; text: string }[];
};

// Each key is the address of the page: /projects/<key>
export const projectDetails: Record<string, ProjectDetails> = {
    kafscope: {
        title: 'Kafscope',
        problem: 'When a message fails in Kafka, you want to know what was in it, why it failed and who is falling behind. Kafscope answers all three in one place.',
        built: [
            'Search messages by text or by field, watch new ones arrive live, and send failed messages back after a preview.',
            'Risky actions, such as deleting a topic, ask you to type its name first. Clusters can also be set to read-only.',
            'Teams sign in with roles or single sign-on, and an audit log shows who changed what.',
        ],
        diagram: [
            [{ name: 'Browser', text: 'React and TypeScript' }],
            [
                { name: 'Kafscope server', text: 'Go, with the web app inside the same file' },
                { name: 'SQLite', text: 'Saved clusters, users and lag history' },
            ],
            [
                { name: 'Apache Kafka', text: 'Topics, messages and groups' },
                { name: 'Schema Registry', text: 'Avro, Protobuf and JSON Schema' },
                { name: 'Kafka Connect', text: 'Connectors' },
            ],
        ],
        screens: [
            { image: '/projects/kafscope-lag.webp', title: 'See who falls behind', text: 'The lag of each consumer group, over time and by partition.' },
            { image: '/projects/kafscope-dead-letter.webp', title: 'Find out why it failed', text: 'The error, and where the message came from.' },
        ],
    },
    veltrix: {
        title: 'Veltrix',
        problem: 'Small businesses need books that always add up, without a subscription or their numbers sitting on someone else’s server. Veltrix runs on your own computer and is free.',
        built: [
            'A double-entry ledger where every entry must balance. Posted entries can’t be edited, only reversed, so the history stays complete.',
            'Money is stored as exact decimals, never rounded floating point numbers. It handles dollars, riel and other currencies.',
            'Invoices, bills, payments and reports all come from the same ledger, with backups that are checked before a restore.',
        ],
        diagram: [
            [{ name: 'App window', text: 'React and TypeScript, in a Tauri desktop app' }],
            [{ name: 'Accounting engine', text: 'Rust. All the money math and rules happen here' }],
            [{ name: 'SQLite', text: 'One database file on your computer' }],
        ],
        screens: [
            { image: '/projects/veltrix-ledger.webp', title: 'Every entry balances', text: 'The journal, shown with sample data.' },
            { image: '/projects/veltrix-reports.webp', title: 'Reports from the ledger', text: 'Trial balance, profit and loss, and balance sheet.' },
        ],
    },
    somrosly: {
        title: 'Somrosly',
        problem: 'Good ideas get lost in screenshots and chats. Somrosly gives them one place to live, where you can sort them into boards and share them with friends.',
        built: [
            'Post pins, save them to public or private boards, and like, comment and reply.',
            'Add friends, chat with them in real time and share pins in the conversation.',
            'Premium memberships through Stripe and PayPal, and sign-up with a code sent by email.',
        ],
        diagram: [
            [{ name: 'Browser', text: 'Django templates and Tailwind CSS' }],
            [
                { name: 'Django', text: 'Pins, boards, accounts and payments' },
                { name: 'Django Channels', text: 'Live chat over WebSocket' },
            ],
            [
                { name: 'MySQL', text: 'All the data' },
                { name: 'MinIO', text: 'Uploaded images' },
                { name: 'Stripe and PayPal', text: 'Memberships' },
            ],
        ],
        screens: [
            { image: '/projects/somrosly-board.webp', title: 'Sort ideas into boards', text: 'Each board can be public or private.' },
            { image: '/projects/somrosly-pin.webp', title: 'Talk about a pin', text: 'Like it, save it or leave a comment.' },
        ],
    },
};

/** The page of a project, if it has one. */
export function projectPage(title: string) {
    const slug = Object.keys(projectDetails).find((key) => projectDetails[key].title === title);
    return slug && `/projects/${slug}`;
}
