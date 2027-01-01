import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
    "sidebar": [
        {
            "type": "doc",
            "id": "index",
            "label": "Wiki home"
        },
        {
            "type": "category",
            "label": "Getting started",
            "collapsed": false,
            "items": [
                "wiki/platforms",
                "wiki/versioning"
            ]
        },
        {
            "type": "category",
            "label": "Data packs",
            "collapsed": true,
            "items": [
                "wiki/json_formats/index",
                "wiki/json_formats/block"
            ]
        },
        {
            "type": "category",
            "label": "Development",
            "collapsed": true,
            "items": [
                "wiki/gradle-setup",
                "wiki/development/contributing"
            ]
        },
        {
            "type": "category",
            "label": "Support",
            "collapsed": true,
            "items": [
                "wiki/support/index",
                "wiki/support/discord",
                "wiki/support/reporting-issues"
            ]
        }
    ]
};

export default sidebar;
