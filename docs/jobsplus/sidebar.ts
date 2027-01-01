import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
    "sidebar": [
        {
            "type": "doc",
            "id": "index",
            "label": "Overview"
        },
        {
            "type": "category",
            "label": "Getting started",
            "collapsed": false,
            "items": [
                "wiki/getting-started/index",
                "wiki/getting-started/how_to_start",
                "wiki/getting-started/how_to_get_exp",
                "wiki/getting-started/coins"
            ]
        },
        {
            "type": "category",
            "label": "Jobs",
            "collapsed": true,
            "items": [
                "wiki/jobs/index",
                "wiki/jobs/alchemist",
                "wiki/jobs/builder",
                "wiki/jobs/digger",
                "wiki/jobs/enchanter",
                "wiki/jobs/farmer",
                "wiki/jobs/fisherman",
                "wiki/jobs/hunter",
                "wiki/jobs/lumberjack",
                "wiki/jobs/miner",
                "wiki/jobs/smith"
            ]
        },
        {
            "type": "category",
            "label": "Server administration",
            "collapsed": true,
            "items": [
                "wiki/configuration",
                "wiki/getting-started/commands"
            ]
        },
        {
            "type": "category",
            "label": "Development",
            "collapsed": true,
            "items": [
                "wiki/custom-jobs",
                "wiki/integrations",
                "wiki/gradle-setup"
            ]
        },
        {
            "type": "link",
            "label": "Support",
            "href": "/docs/daqem/wiki/support"
        }
    ]
};

export default sidebar;
