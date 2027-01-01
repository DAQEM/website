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
                "wiki/installation",
                "wiki/crafting"
            ]
        },
        {
            "type": "category",
            "label": "Reference",
            "collapsed": true,
            "items": [
                "wiki/tools",
                "wiki/progression"
            ]
        },
        {
            "type": "category",
            "label": "Development",
            "collapsed": true,
            "items": [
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
