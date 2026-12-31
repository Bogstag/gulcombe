# Properties

Notes about Gûlcombë use of Properties that is in the frontmatter.

## Common or Obsidian Properties

| Property   | Type | Description                                                     |
|------------|------|-----------------------------------------------------------------|
| tags       | List | Tags                                                            |
| aliases    | List | Alternative names for note, or for notes that have changed name |
| cssclasses | List | Allows you to style individual notes using CSS snippets.        |

## VitePress Properties

If there is some Properties that is not only used by VitePress then it should be moved.

| Property      | Type         | Description                                                             |
|---------------|--------------|-------------------------------------------------------------------------|
| aside         |              |                                                                         |
| description   | String       | Description for the page.                                               |
| editLink      | boolean      | Whether to display edit link in the footer of the current page.         |
| features      |              | home page only                                                          |
| footer        | boolean      | Whether to display footer.                                              |
| hero          |              | home page only                                                          |
| isHome        | boolean      | Determine if the current page is the home page.                         |
| lastUpdated   | Date         | Whether to display last updated text in the footer of the current page. |
| layout        |              |                                                                         |
| navbar        | boolean      | Whether to display navbar.                                              |
| outline       | 'deep'       | The levels of header in the outline to display for the page.            |
| pageClass     | string       | Add extra class name to a specific page.                                |
| sidebar       | boolean      | Whether to display sidebar.                                             |
| status        |              |                                                                         |
| tags          |              |                                                                         |
| title         | String       | Title for the page.                                                     |
| titleTemplate | String       | The suffix for the title.                                               |
| head          | HeadConfig[] | Specify extra head tags to be injected for the current page.            |

### pageClass

Add extra class name to a specific page. `pageClass: custom-page-class`
Then you can customize styles of this specific page in .vitepress/theme/custom.css file: `.custom-page-class {}`

## Sort order

Obsidian Linter can sort properties in YAML and this is the current order.

1. isHome
1. layout
1. status
1. title
1. titleTemplate
1. description
1. pageClass
1. lastUpdated
1. tags
1. navbar
1. sidebar
1. aside
1. outline
1. editLink
1. footer
1. hero
1. features
