# Syncfusion ASP.NET Core DOCX Editor Demos

This repository contains the Syncfusion ASP.NET Core Document Editor (DOCX Editor) sample browser. It demonstrates document editing, formatting, layout, collaboration, import/export, printing, spell checking, and server-side document processing.

The samples use the Syncfusion EJ2 Document Editor and ASP.NET Core MVC components, with a separate project and solution for each supported .NET release.

## Prerequisites

- Install the matching .NET SDK:
  - .NET 8: `dotnet --list-sdks` should show an 8.x SDK
  - .NET 9: 9.x
  - .NET 10: 10.x
  - .NET 11: 11.x
- Package restore requires access to NuGet.org or an available configured package source.
- Add a valid Syncfusion license key to `SyncfusionLicense.txt` in the repository root. The application registers this key at startup.

## Build and run

Run all commands from the repository root in PowerShell.

### .NET 8

```powershell
dotnet build .\EJ2CoreSampleBrowser_NET8.sln
dotnet run --no-build --project .\EJ2CoreSampleBrowser_NET8.csproj
```

### .NET 9

```powershell
dotnet build .\EJ2CoreSampleBrowser_NET9.sln
dotnet run --no-build --project .\EJ2CoreSampleBrowser_NET9.csproj
```

### .NET 10

```powershell
dotnet build .\EJ2CoreSampleBrowser_NET10.sln
dotnet run --no-build --project .\EJ2CoreSampleBrowser_NET10.csproj
```

### .NET 11

```powershell
dotnet build .\EJ2CoreSampleBrowser_NET11.sln
dotnet run --no-build --project .\EJ2CoreSampleBrowser_NET11.csproj
```

The project launch profile runs at [http://localhost:61596](http://localhost:61596/) and redirects to the Document Editor default sample at [http://localhost:61596/documenteditor/default](http://localhost:61596/documenteditor/default).

Stop the application with `Ctrl+C`.

To build without running, use the matching `dotnet build` command. To let `dotnet run` build the project automatically, omit `--no-build`.

## Included demos

The sample browser includes demonstrations for:

- Document editing and opening, importing, and exporting documents
- Character and paragraph formatting
- Styles, lists, bullets and numbering
- Tables, sections, headers and footers, and multiple columns
- Charts, notes, images, hyperlinks, bookmarks, and auto shapes
- Comments and track changes
- Document protection and form fields
- Mail merge and document comparison
- Toolbar, ribbon, context menu, and UI customization
- Right-to-left layout, rulers, web layout, and print output
- Auto-save, spell check, content navigation, and heading navigation

The Razor views are in [Views/DocumentEditor](Views/DocumentEditor), and their server-side ASP.NET Core controllers are in [Controllers/DocumentEditor](Controllers/DocumentEditor).

## Server-side document services

The `DocumentEditorController` provides document import, export, comparison, clipboard, mail merge, and conversion services under the `/api/documenteditor` route.

Supported document workflows include `.docx`, `.doc`, `.dot`, `.dotx`, `.dotm`, `.rtf`, `.txt`, `.html`, `.odt`, `.xml`, `.md`, and `.sfdt`, subject to the format support of the Syncfusion packages used by each demo.

## Project structure

- `EJ2CoreSampleBrowser_NET8.csproj` / `EJ2CoreSampleBrowser_NET8.sln` - .NET 8 project
- `EJ2CoreSampleBrowser_NET9.csproj` / `EJ2CoreSampleBrowser_NET9.sln` - .NET 9 project
- `EJ2CoreSampleBrowser_NET10.csproj` / `EJ2CoreSampleBrowser_NET10.sln` - .NET 10 project
- `EJ2CoreSampleBrowser_NET11.csproj` / `EJ2CoreSampleBrowser_NET11.sln` - .NET 11 project
- `Views/DocumentEditor` - Document Editor demo Razor views
- `Controllers/DocumentEditor` - sample data and document processing endpoints
- `App_Data` - bundled dictionaries and spell-check configuration
- `wwwroot` - scripts, styles, assets, and sample documents
