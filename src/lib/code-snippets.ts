'use client'

// 代码片段模板
export interface CodeSnippet {
  id: string
  name: string
  language: string
  code: string
  description: string
}

export const CODE_SNIPPETS: CodeSnippet[] = [
  // TypeScript/JavaScript
  {
    id: 'ts-function',
    name: 'Function',
    language: 'typescript',
    description: 'Arrow function',
    code: `const myFunction = (param: string): void => {
  console.log(param)
}`,
  },
  {
    id: 'ts-async',
    name: 'Async Function',
    language: 'typescript',
    description: 'Async arrow function',
    code: `const fetchData = async (url: string) => {
  const response = await fetch(url)
  return response.json()
}`,
  },
  {
    id: 'ts-interface',
    name: 'Interface',
    language: 'typescript',
    description: 'TypeScript interface',
    code: `interface User {
  id: string
  name: string
  email: string
  createdAt: Date
}`,
  },
  // React
  {
    id: 'react-component',
    name: 'React Component',
    language: 'tsx',
    description: 'Functional component',
    code: `export function MyComponent({ title }: Props) {
  return (
    <div className="container">
      <h1>{title}</h1>
    </div>
  )
}`,
  },
  {
    id: 'react-hook',
    name: 'Custom Hook',
    language: 'typescript',
    description: 'React custom hook',
    code: `export function useCustomHook(initialValue: string) {
  const [value, setValue] = useState(initialValue)

  const reset = () => setValue(initialValue)

  return { value, setValue, reset }
}`,
  },
  // Python
  {
    id: 'python-function',
    name: 'Python Function',
    language: 'python',
    description: 'Python function with type hints',
    code: `def process_data(data: list[dict]) -> dict:
    """Process the input data."""
    result = {}
    for item in data:
        result[item['id']] = item
    return result`,
  },
  {
    id: 'python-class',
    name: 'Python Class',
    language: 'python',
    description: 'Python class with dataclass',
    code: `@dataclass
class User:
    id: str
    name: str
    email: str

    def display(self) -> str:
        return f"{self.name} <{self.email}>"`,
  },
  // Go
  {
    id: 'go-function',
    name: 'Go Function',
    language: 'go',
    description: 'Go function with error handling',
    code: `func processData(data []byte) (Result, error) {
    var result Result
    if err := json.Unmarshal(data, &result); err != nil {
        return Result{}, fmt.Errorf("unmarshal: %w", err)
    }
    return result, nil
}`,
  },
  {
    id: 'go-struct',
    name: 'Go Struct',
    language: 'go',
    description: 'Go struct with JSON tags',
    code: `type User struct {
    ID        string    \`json:"id"\`
    Name      string    \`json:"name"\`
    Email     string    \`json:"email"\`
    CreatedAt time.Time \`json:"created_at"\`
}`,
  },
  // Rust
  {
    id: 'rust-function',
    name: 'Rust Function',
    language: 'rust',
    description: 'Rust function with Result',
    code: `fn process_data(data: &str) -> Result<Data, Error> {
    let parsed: Data = serde_json::from_str(data)?;
    Ok(parsed)
}`,
  },
  {
    id: 'rust-struct',
    name: 'Rust Struct',
    language: 'rust',
    description: 'Rust struct with derive macros',
    code: `#[derive(Debug, Serialize, Deserialize)]
struct User {
    id: String,
    name: String,
    email: String,
    created_at: DateTime<Utc>,
}`,
  },
  // SQL
  {
    id: 'sql-select',
    name: 'SQL Query',
    language: 'sql',
    description: 'SELECT with JOIN',
    code: `SELECT u.id, u.name, o.total
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE u.status = 'active'
ORDER BY o.created_at DESC
LIMIT 10;`,
  },
  // Shell
  {
    id: 'bash-script',
    name: 'Bash Script',
    language: 'bash',
    description: 'Bash script with variables',
    code: '#!/bin/bash\nset -e\n\nNAME="${1:-default}"\necho "Processing: $NAME"\n\nif [ -f "$NAME" ]; then\n    cat "$NAME"\nfi',
  },
]

// 根据语言过滤代码片段
export function getSnippetsByLanguage(language: string): CodeSnippet[] {
  const langMap: Record<string, string[]> = {
    typescript: ['typescript', 'tsx'],
    javascript: ['typescript', 'tsx'], // JS 也可以用 TS 片段
    tsx: ['typescript', 'tsx'],
    jsx: ['typescript', 'tsx'],
    python: ['python'],
    go: ['go'],
    rust: ['rust'],
    sql: ['sql'],
    bash: ['bash'],
    shell: ['bash'],
  }

  const mappedLangs = langMap[language] || [language]
  return CODE_SNIPPETS.filter((s) => mappedLangs.includes(s.language))
}
