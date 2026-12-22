if (!window) {

    var window = exports.window = {};
}
window.samplesList = [ 
   {
        "name": "DOCX Editor",
        "directory": "DocumentEditor",
        "category": "Editors",
        "ftName": "document-editor",
        "hideOnDevice": true,
        "samples": [
            {
                "url": "Default",
                "name": "Default Functionalities",
                "category": "DocumentEditor",
                "order": 0,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036342",
                "sourceFiles": [
                    { "displayName": "Default.cshtml", path: "../Views/DocumentEditor/Default.cshtml" },
                    { "displayName": "DefaultController.cs", path: "../Controllers/DocumentEditor/DefaultController.cs" }
                ]
            },
			{
                "url": "BindUItoDocument",
                "name": "Bind UI To Document",
                "category": "DocumentEditor",
                "order": 0,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036350",
                "sourceFiles": [
                    { "displayName": "BindUIToDocument.cshtml", path: "../Views/DocumentEditor/BindUIToDocument.cshtml" },
                    { "displayName": "BindUIToDocumentController.cs", path: "../Controllers/DocumentEditor/BindUIToDocumentController.cs" }
                ]
            },
            {
                "url": "DocumentList",
                "name": "Document List",
                "category": "File Management",
                "order": 1,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036343",
                "sourceFiles": [
                    { "displayName": "DocumentList.cshtml", path: "../Views/DocumentEditor/DocumentList.cshtml" },
                    { "displayName": "DocumentListController.cs", path: "../Controllers/DocumentEditor/DocumentListController.cs" }
                ]
            },
            {
                "url": "MailMerge",
                "name": "Mail Merge",
                "category": "Mail Merge",
                "order": 2,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036365",
				"sourceFiles": [
                    { "displayName": "MailMerge.cshtml", path: "../Views/DocumentEditor/MailMerge.cshtml" },
                    { "displayName": "MailMergeController.cs", path: "../Controllers/DocumentEditor/MailMergeController.cs" }
                ]
            },
            {
                "url": "Comments",
                "name": "Comments",
                "category": "Review",
                "order": 3,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036362",
                "sourceFiles": [
                    { "displayName": "Comments.cshtml", path: "../Views/DocumentEditor/Comments.cshtml" },
                    { "displayName": "CommentsController.cs", path: "../Controllers/DocumentEditor/CommentsController.cs" }
                ]
            },
            {
                "url": "TrackChanges",
                "name": "Track Changes",
                "category": "Review",
                "order": 3,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036363",
                "notificationDescription" : "Updated the Blazor Document Editor Track Changes demo to allow customization of colors for insertions, deletions, inserted rows, and deleted rows.",
                "sourceFiles": [
                    { "displayName": "TrackChanges.cshtml", path: "../Views/DocumentEditor/TrackChanges.cshtml" },
                    { "displayName": "TrackChangesController.cs", path: "../Controllers/DocumentEditor/TrackChangesController.cs" }
                ]
            },
            {
                "url": "CompareDocuments",
                "name": "Compare Documents",
                "category": "Review",
                "notificationDescription" : "This example demonstrates Word document comparison in the Document Editor. Upload two documents and click Compare button to view differences as tracked changes.",
                "order": 3,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "026",
                "uid": "0036364",
                "sourceFiles": [
                    {
                        "displayName": "CompareDocuments.cshtml", path: "../Views/DocumentEditor/CompareDocuments.cshtml"
                    },
                    {
                        "displayName": "CompareDocumentsController.cs", path: "../Controllers/DocumentEditor/CompareDocumentsController.cs"
                    }
                ],
                "hideOnDevice": true
            },
            {
                "url": "SpellCheck",
                "name": "Spell Checking",
                "category": "Review",
                "order": 3,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036374",
                "sourceFiles": [
                {
                    "displayName": "SpellCheck.cshtml",
                    "path": "../Views/DocumentEditor/SpellCheck.cshtml"
                },
                {
                    "displayName": "SpellCheck.cs",
                    "path": "../Controllers/DocumentEditor/SpellCheckController.cs"
                }
                ],
                "hideOnDevice": true
            },
            {
                "url": "DocumentProtection",
                "name": "Document Protection",
                "category": "Security",
                "order": 4,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036358",
                "sourceFiles": [
                    { "displayName": "DocumentProtection.cshtml", path: "../Views/DocumentEditor/DocumentProtection.cshtml" },
                    { "displayName": "DocumentProtectionController.cs", path: "../Controllers/DocumentEditor/DocumentProtectionController.cs" }
                ]
            },
            {
                "url": "RibbonCustomization",
                "name": "Ribbon Customization",
                "category": "Customization",
                "order": 5,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036373",
                "sourceFiles": [
                    { "displayName": "RibbonCustomization.cshtml", path: "../Views/DocumentEditor/RibbonCustomization.cshtml" },
                    { "displayName": "RibbonCustomizationController.cs", path: "../Controllers/DocumentEditor/RibbonCustomizationController.cs" }
                ]
            },
            {
                "url": "CustomContextMenu",
                "name": "Custom Context Menu",
                "category": "Customization",
                "order": 5,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036355",
                "sourceFiles": [
                    { "displayName": "CustomContextMenu.cshtml", path: "../Views/DocumentEditor/CustomContextMenu.cshtml" },
                    { "displayName": "CustomContextMenuController.cs", path: "../Controllers/DocumentEditor/CustomContextMenuController.cs" }
                ]
            },
            {
                "url": "AutoSave",
                "name": "Auto Save",
                "category": "Customization",
                "order": 5,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036356",
                "sourceFiles": [
                    { "displayName": "AutoSave.cshtml", path: "../Views/DocumentEditor/AutoSave.cshtml" },
                    { "displayName": "AutoSaveController.cs", path: "../Controllers/DocumentEditor/AutoSaveController.cs" }
                ]
            },
            {
                "url": "ToolbarCustomization",
                "name": "Toolbar Customization",
                "category": "Customization",
                "order": 5,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036361",
                "sourceFiles": [
                    { "displayName": "ToolbarCustomization.cshtml", path: "../Views/DocumentEditor/ToolbarCustomization.cshtml" },
                    { "displayName": "ToolbarCustomizationController.cs", path: "../Controllers/DocumentEditor/ToolbarCustomizationController.cs" }
                ]
            },
            {
                "url": "ColorpickerCustomization",
                "name": "Colorpicker Customization",
                "category": "Customization",
                "order": 5,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036369",
                "sourceFiles": [
                    { "displayName": "ColorpickerCustomization.cshtml", path: "../Views/DocumentEditor/ColorpickerCustomization.cshtml" },
                    { "displayName": "ColorpickerCustomizationController.cs", path: "../Controllers/DocumentEditor/ColorpickerCustomizationController.cs" }
                ]
            },
            {
                "url": "RightToLeft",
                "name": "Right To Left",
                "category": "RTL",
                "order": 6,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036354",
                "sourceFiles": [
                    { "displayName": "RightToLeft.cshtml", path: "../Views/DocumentEditor/RightToLeft.cshtml" },
                    { "displayName": "RightToLeftController.cs", path: "../Controllers/DocumentEditor/RightToLeftController.cs" }
                ]
            },
            {
                "url": "Print",
                "name": "Print",
                "category": "Exporting",
                "order": 7,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036353",
				"sourceFiles": [
                    { "displayName": "Print.cshtml", path: "../Views/DocumentEditor/Print.cshtml" },
                    { "displayName": "PrintController.cs", path: "../Controllers/DocumentEditor/PrintController.cs" }
                ]
            },
            {
                "url": "Export",
                "name": "Advanced Exporting",
                "category": "Exporting",
                "order": 7,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036368",
				"sourceFiles": [
                    { "displayName": "Export.cshtml", path: "../Views/DocumentEditor/Export.cshtml" },
                    { "displayName": "ExportController.cs", path: "../Controllers/DocumentEditor/ExportController.cs" }
                ]
            },
            {
                "url": "TableOfContents",
                "name": "Table of Contents",
                "category": "References",
                "order": 8,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036352",
                "sourceFiles": [
                    { "displayName": "TableOfContents.cshtml", path: "../Views/DocumentEditor/TableOfContents.cshtml" },
                    { "displayName": "TableOfContentsController.cs", path: "../Controllers/DocumentEditor/TableOfContentsController.cs" }
                ]
            },
            {
                "url": "Notes",
                "name": "Footnotes and Endnotes",
                "category": "References",
                "order": 8,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036366",
                "sourceFiles": [
                    { "displayName": "Notes.cshtml", path: "../Views/DocumentEditor/Notes.cshtml" },
                    { "displayName": "NotesController.cs", path: "../Controllers/DocumentEditor/NotesController.cs" }
                ]
            },
			{
                "url": "AutoShapes",
                "name": "Auto Shapes",
                "category": "Shapes",
                "order": 9,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036372",
                "sourceFiles": [
                    { "displayName": "AutoShapes.cshtml", path: "../Views/DocumentEditor/AutoShapes.cshtml" },
                    { "displayName": "AutoShapesController.cs", path: "../Controllers/DocumentEditor/AutoShapesController.cs" }
                ]
            },
            {
                "url": "WebLayout",
                "name": "Web Layout",
                "category": "View",
                "order": 9,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036359",
				"sourceFiles": [
                    { "displayName": "WebLayout.cshtml", path: "../Views/DocumentEditor/WebLayout.cshtml" },
                    { "displayName": "WebLayoutController.cs", path: "../Controllers/DocumentEditor/WebLayoutController.cs" }
                ]
            },
            {
                "url": "Ruler",
                "name": "Ruler",
                "category": "View",
                "order": 9,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036371",
				"sourceFiles": [
                    { "displayName": "Ruler.cshtml", path: "../Views/DocumentEditor/Ruler.cshtml" },
                    { "displayName": "RulerController.cs", path: "../Controllers/DocumentEditor/RulerController.cs" }
                ]
            },
            {
                "url": "HeadingNavigation",
                "name": "Heading Navigation",
                "category": "View",
                "order": 9,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036370",
				"sourceFiles": [
                    { "displayName": "HeadingNavigation.cshtml", path: "../Views/DocumentEditor/HeadingNavigation.cshtml" },
                    { "displayName": "HeadingNavigationController.cs", path: "../Controllers/DocumentEditor/HeadingNavigationController.cs" }
                ]
            },
            {
                "url": "ContentNavigation",
                "name": "Content Navigation",
                "notificationDescription": "This demo showcases the content navigation feature in the DOCX Editor. It automatically identifies and highlights predefined content, creates bookmarks for highlighted occurrences, and enables users to navigate between findings through an interactive navigation pane with page references and content previews.",
                "category": "View",
                "order": 9,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036375",
                "sourceFiles": [
                    { "displayName": "ContentNavigation.cshtml", path: "../Views/DocumentEditor/ContentNavigation.cshtml" },
                    { "displayName": "ContentNavigationController.cs", path: "../Controllers/DocumentEditor/ContentNavigationController.cs" }
                ]
            },
            {
                "url": "CharacterFormat",
                "name": "Character Formatting",
                "category": "Editing Features",
                "order": 10,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036344",
                "sourceFiles": [
                    { "displayName": "CharacterFormat.cshtml", path: "../Views/DocumentEditor/CharacterFormat.cshtml" },
                    { "displayName": "CharacterFormatController.cs", path: "../Controllers/DocumentEditor/CharacterFormatController.cs" }
                ]
            },
            {
                "url": "ParagraphFormat",
                "name": "Paragraph Formatting",
                "category": "Editing Features",
                "order": 10,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036345",
                "sourceFiles": [
                    { "displayName": "ParagraphFormat.cshtml", path: "../Views/DocumentEditor/ParagraphFormat.cshtml" },
                    { "displayName": "ParagraphFormatController.cs", path: "../Controllers/DocumentEditor/ParagraphFormatController.cs" }
                ]
            },
            {
                "url": "Styles",
                "name": "Styles",
                "category": "Editing Features",
                "order": 10,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036346",
                "sourceFiles": [
                    { "displayName": "Styles.cshtml", path: "../Views/DocumentEditor/Styles.cshtml" },
                    { "displayName": "StylesController.cs", path: "../Controllers/DocumentEditor/StylesController.cs" }
                ]
            },
            {
                "url": "BulletsAndNumbering",
                "name": "Bullets and Numbering",
                "category": "Editing Features",
                "order": 10,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036347",
                "sourceFiles": [
                    { "displayName": "BulletsAndNumbering.cshtml", path: "../Views/DocumentEditor/BulletsAndNumbering.cshtml" },
                    { "displayName": "BulletsAndNumberingController.cs", path: "../Controllers/DocumentEditor/BulletsAndNumberingController.cs" }
                ]
            },
            {
                "url": "HyperlinksAndBookmarks",
                "name": "Hyperlinks and Bookmarks",
                "category": "Editing Features",
                "order": 10,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036348",
                "sourceFiles": [
                    { "displayName": "HyperlinksAndBookmarks.cshtml", path: "../Views/DocumentEditor/HyperlinksAndBookmarks.cshtml" },
                    { "displayName": "HyperlinksAndBookmarksController.cs", path: "../Controllers/DocumentEditor/HyperlinksAndBookmarksController.cs" }
                ]
            },
            {
                "url": "TableFormat",
                "name": "Table Formatting",
                "category": "Editing Features",
                "order": 10,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036349",
                "sourceFiles": [
                    { "displayName": "TableFormat.cshtml", path: "../Views/DocumentEditor/TableFormat.cshtml" },
                    { "displayName": "TableFormatController.cs", path: "../Controllers/DocumentEditor/TableFormatController.cs" }
                ]
            },
            {
                "url": "SectionFormat",
                "name": "Section Formatting",
                "category": "Editing Features",
                "order": 10,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "00363450",
                "sourceFiles": [
                    { "displayName": "SectionFormat.cshtml", path: "../Views/DocumentEditor/SectionFormat.cshtml" },
                    { "displayName": "SectionFormatController.cs", path: "../Controllers/DocumentEditor/SectionFormatController.cs" }
                ]
            },
            {
                "url": "HeadersAndFooters",
                "name": "Headers and Footers",
                "category": "Editing Features",
                "order": 10,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036351",
                "sourceFiles": [
                    { "displayName": "HeadersAndFooters.cshtml", path: "../Views/DocumentEditor/HeadersAndFooters.cshtml" },
                    { "displayName": "HeadersAndFootersController.cs", path: "../Controllers/DocumentEditor/HeadersAndFootersController.cs" }
                ]
            },
            {
                "url": "FormFields",
                "name": "Form Fields",
                "category": "Editing Features",
                "order": 10,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036360",
				"sourceFiles": [
                    { "displayName": "FormFields.cshtml", path: "../Views/DocumentEditor/FormFields.cshtml" },
                    { "displayName": "FormFieldsController.cs", path: "../Controllers/DocumentEditor/FormFieldsController.cs" }
                ]
            },
            {
                "url": "MultipleColumns",
                "name": "Multiple Columns",
                "category": "Editing Features",
                "order": 10,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036367",
                "sourceFiles": [
                    { "displayName": "MultipleColumns.cshtml", path: "../Views/DocumentEditor/MultipleColumns.cshtml" },
                    { "displayName": "MultipleColumnsController.cs", path: "../Controllers/DocumentEditor/MultipleColumnsController.cs" }
                ]
            },
            {
                "url": "InsertTemplates",
                "name": "Insert Templates",
                "type": "New",
                "category": "Editing Features",
                "order": 10,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036376",
                "sourceFiles": [
                    { "displayName": "InsertTemplates.cshtml", path: "../Views/DocumentEditor/InsertTemplates.cshtml" },
                    { "displayName": "InsertTemplatesController.cs", path: "../Controllers/DocumentEditor/InsertTemplatesController.cs" }
                ],
                "notificationDescription" : "Insert templates faster by clicking a template item or simply dragging and dropping it at the current cursor position in the ASP.NET CORE DOCX Editor."
            },
            {
                "url": "PasteOptions",
                "name": "Paste Options",
                "type": "New",
                "category": "Editing Features",
                "order": 10,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036377",
                "sourceFiles": [
                    { "displayName": "PasteOptions.cshtml", path: "../Views/DocumentEditor/PasteOptions.cshtml" },
                    { "displayName": "PasteOptions.cs", path: "../Controllers/DocumentEditor/PasteOptionsController.cs" }
                ],
                "notificationDescription" : "Quickly insert predefined content and control how formatting is applied using various paste options in the ASP.NET Core DOCX Editor."
            },
            {
                "url": "Chart",
                "name": "Chart Preservation",
                "category": "Charts",
                "order": 11,
                "component": "DocumentEditor",
                "dir": "DocumentEditor",
                "parentId": "035",
                "uid": "0036357",
                "sourceFiles": [
                    { "displayName": "Chart.cshtml", path: "../Views/DocumentEditor/Chart.cshtml" },
                    { "displayName": "ChartController.cs", path: "../Controllers/DocumentEditor/ChartController.cs" }
                ]
            },
        ],
        "order": 4,
        "uid": "035"
    }
]
