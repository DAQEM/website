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
                "wiki/getting-started/installation",
                "wiki/getting-started/configuration"
            ]
        },
        {
            "type": "category",
            "label": "Data packs",
            "collapsed": true,
            "items": [
                "wiki/creating-restrictions/file-structure",
                "wiki/creating-restrictions/restriction-types",
                "wiki/examples"
            ]
        },
        {
            "type": "category",
            "label": "Development",
            "collapsed": true,
            "items": [
                "wiki/gradle-setup",
                "wiki/api"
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
