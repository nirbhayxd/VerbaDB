// GuideContent.tsx
// Full user guide for VerbaDB. Shown inside the "Guide" popup in App.tsx.

import type { ReactNode } from "react";

type Colors = {
  text: string;
  textMuted: string;
  accent: string;
  danger: string;
  border: string;
  bg: string;
  surface: string;
  primary: string;
};

export default function GuideContent({ c }: { c: Colors }) {
  const codeStyle = {
    background: c.bg,
    border: `1px solid ${c.border}`,
    borderRadius: "4px",
    padding: "1px 6px",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "12px",
    color: c.text,
  } as const;

  const Code = ({ children }: { children: ReactNode }) => <code style={codeStyle}>{children}</code>;

  const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
    <section id={id} style={{ marginBottom: "28px" }}>
      <h3 style={{ margin: "0 0 10px", fontSize: "16px", color: c.accent, borderBottom: `1px solid ${c.border}`, paddingBottom: "6px" }}>
        {title}
      </h3>
      <div style={{ color: c.textMuted, fontSize: "13.5px", lineHeight: 1.7 }}>{children}</div>
    </section>
  );

  const P = ({ children }: { children: ReactNode }) => <p style={{ margin: "0 0 10px" }}>{children}</p>;

  const List = ({ items }: { items: ReactNode[] }) => (
    <ul style={{ margin: "0 0 10px", paddingLeft: "20px" }}>
      {items.map((it, i) => (
        <li key={i} style={{ marginBottom: "4px" }}>{it}</li>
      ))}
    </ul>
  );

  const Callout = ({ kind, children }: { kind: "warn" | "info"; children: ReactNode }) => (
    <div
      style={{
        margin: "10px 0 12px",
        padding: "10px 12px",
        borderRadius: "8px",
        fontSize: "13px",
        lineHeight: 1.6,
        border: `1px solid ${kind === "warn" ? c.danger : c.border}`,
        background: kind === "warn" ? `${c.danger}14` : c.bg,
        color: kind === "warn" ? c.danger : c.textMuted,
      }}
    >
      {children}
    </div>
  );

  const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
    <div style={{ overflowX: "auto", margin: "0 0 12px", border: `1px solid ${c.border}`, borderRadius: "8px" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px" }}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} style={{ textAlign: "left", padding: "8px 10px", background: c.bg, color: c.text, borderBottom: `1px solid ${c.border}` }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (
                <td key={j} style={{ padding: "7px 10px", borderBottom: i === rows.length - 1 ? "none" : `1px solid ${c.border}`, verticalAlign: "top" }}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom: "24px", padding: "12px 14px", background: c.bg, border: `1px solid ${c.border}`, borderRadius: "8px", fontSize: "13px", color: c.textMuted, lineHeight: 1.8 }}>
        <strong style={{ color: c.text }}>In this guide:</strong> 1 Basics · 2 Viewing &amp; searching · 3 Conditions · 4 Adding rows · 5 Updating ·
        6 Deleting · 7 Same-name rows · 8 "All" &amp; bulk changes · 9 Tables &amp; columns · 10 Cleaning up data · 11 Hashing &amp; salting · 12 Undo &amp; Redo · 13 Safety · 14 Cheat sheet · 15 Messages · 16 Limits
      </div>

      {/* ---------- 1 ---------- */}
      <Section id="g-basics" title="1. The basics">
        <P>
          Choose a table from the tabs at the bottom, type a plain-English command, and press <Code>Enter</Code> or click <Code>Run Command</Code>.
          VerbaDB turns your sentence into SQL, checks it against your table's real columns, and runs it. You never have to write SQL.
        </P>
        <List
          items={[
            <>Commands work on the <strong>table that is selected</strong>. Switch tabs to work on another table.</>,
            <>Use column names as they appear in the grid header. Spaces and capitals are fine: <Code>first name</Code> works for <Code>first_name</Code>, and plurals such as <Code>salaries</Code> work too.</>,
            <>The name <Code>id</Code> means the primary key, and <Code>name</Code> means the table's name column.</>,
            <>Polite words are ignored: <Code>please add ...</Code>, <Code>can you delete 13</Code>.</>,
            <>You can type <Code>undo</Code> or <Code>redo</Code> as a command, as well as using the arrows.</>,
            <>If you mistype a column or a command word, VerbaDB says what it could not find and suggests the closest match. It never guesses silently.</>,
            <><Code>Debug</Code> (top bar) shows the exact SQL for every command and how many rows it changed.</>,
          ]}
        />
        <P><strong>How values are read</strong></P>
        <List
          items={[
            <><strong>Capital letters are kept.</strong> <Code>John Smith</Code> is saved as <Code>John Smith</Code>.</>,
            <>Several words are fine. A value continues until the next column name or the word <Code>and</Code>. Use quotes to be exact: <Code>first_name "Mary Ann"</Code>.</>,
            <><strong>Numbers</strong>: <Code>5000</Code>, <Code>5,000</Code>, <Code>12.5</Code>, <Code>$4,500</Code> and <Code>5k</Code> (= 5000) all work.</>,
            <><strong>True / false</strong>: <Code>true</Code>, <Code>yes</Code>, <Code>on</Code>, <Code>active</Code>, <Code>1</Code> or <Code>false</Code>, <Code>no</Code>, <Code>off</Code>, <Code>inactive</Code>, <Code>0</Code>.</>,
            <><strong>Dates</strong>: <Code>2024-01-05</Code>, or <Code>today</Code> / <Code>now</Code>.</>,
            <><strong>Empty value</strong>: <Code>null</Code>, <Code>empty</Code>, <Code>blank</Code> or <Code>none</Code> store a real NULL. Put it in quotes to store the word itself.</>,
            <>Quotes, semicolons and other special characters inside values are handled safely.</>,
          ]}
        />
        <Callout kind="warn">
          <strong>Always keep a backup.</strong> Commands change your real database. Undo helps with most mistakes, but it is not a backup.
        </Callout>
      </Section>

      {/* ---------- 2 ---------- */}
      <Section id="g-view" title="2. Viewing and searching (read-only)">
        <P>
          These commands only read data. Results open in a window, and nothing is changed. Start with <Code>show</Code>, <Code>list</Code>, <Code>find</Code>, <Code>get</Code>,
          <Code>display</Code> or <Code>search</Code>.
        </P>
        <Table
          head={["You type", "What you get"]}
          rows={[
            [<Code>show all</Code>, "Every row (first 200 by default)."],
            [<Code>show nirbhay</Code>, "Rows whose name is nirbhay (not case sensitive)."],
            [<Code>show 13</Code>, "The row with ID 13."],
            [<Code>show name, salary</Code>, "Only those columns."],
            [<Code>show salary of nirbhay</Code>, "Just the salary column for nirbhay."],
            [<Code>show where salary &gt; 5000</Code>, "Rows matching a condition (see section 3)."],
            [<Code>show city paris sorted by salary desc</Code>, "Sorted. Use asc / desc, or \"highest first\" / \"lowest first\"."],
            [<Code>show where city is paris limit 10</Code>, "At most 10 rows."],
            [<Code>top 5 by salary</Code>, "The 5 highest salaries. Use bottom 3 by salary for the lowest."],
            [<><Code>first 10</Code> / <Code>last 5</Code></>, "The first or last rows by ID."],
            [<Code>show distinct city</Code>, "Each different city once."],
            [<Code>who has the highest salary</Code>, "The row with the largest salary. Also lowest."],
          ]}
        />
        <P><strong>Counting and maths</strong></P>
        <Table
          head={["You type", "What you get"]}
          rows={[
            [<Code>how many employees</Code>, <>The number of rows. Also <Code>count</Code>.</>],
            [<Code>how many are active</Code>, "Counts rows that match."],
            [<Code>count where salary &gt; 5000</Code>, "Counts with a condition."],
            [<Code>count by city</Code>, "A count for each city."],
            [<Code>average salary</Code>, "The average. Also total / sum, min, max, highest, lowest."],
            [<Code>average salary by city</Code>, "The average for each city."],
            [<Code>total salary where city is paris</Code>, "A total with a condition."],
          ]}
        />
        <List
          items={[
            <>Number maths (sum, average, min, max) only works on number columns.</>,
            <>Results are capped at 200 rows unless you say <Code>limit N</Code> (up to 1,000).</>,
            <>Power users can type a plain read-only <Code>select ... from ...</Code> statement. Anything that changes data is refused.</>,
            <>The magnifier icon at the bottom right is a quick search box that lists matches with their IDs.</>,
          ]}
        />
      </Section>

      {/* ---------- 3 ---------- */}
      <Section id="g-where" title="3. Conditions: saying which rows">
        <P>
          Updates, deletes and searches all use the same way of choosing rows. Put a condition after <Code>where</Code> (or <Code>whose</Code>, <Code>with</Code>, <Code>for</Code>, <Code>of</Code>),
          or just say the ID or the name.
        </P>
        <Table
          head={["You can say", "Meaning"]}
          rows={[
            [<><Code>13</Code>, <Code>id 13</Code>, <Code>user 13</Code></>, "The row with that ID."],
            [<Code>13, 14 and 15</Code>, "Several IDs at once."],
            [<><Code>nirbhay</Code>, <Code>named nirbhay</Code></>, "The name column equals nirbhay (any capitals)."],
            [<><Code>city is paris</Code>, <Code>city = paris</Code>, <Code>city paris</Code></>, "Equals."],
            [<><Code>salary is not 5000</Code>, <Code>salary != 5000</Code></>, "Not equal."],
            [<><Code>salary &gt; 5000</Code>, <Code>over</Code>, <Code>above</Code>, <Code>more than</Code>, <Code>greater than</Code></>, "Bigger than."],
            [<><Code>salary &lt; 5000</Code>, <Code>under</Code>, <Code>below</Code>, <Code>less than</Code></>, "Smaller than."],
            [<><Code>at least 5000</Code>, <Code>at most 5000</Code></>, <>Greater than or equal / less than or equal (<Code>&gt;=</Code>, <Code>&lt;=</Code>).</>],
            [<Code>salary between 1000 and 2000</Code>, "In a range."],
            [<Code>city in delhi, paris</Code>, "One of several values. Also: is one of."],
            [<Code>first_name contains ni</Code>, "Text contains. Also: does not contain."],
            [<Code>first_name starts with n</Code>, "Starts with. Also: ends with."],
            [<><Code>city is empty</Code>, <Code>salary is null</Code></>, "Has no value."],
            [<><Code>city is not empty</Code>, <Code>has a value</Code></>, "Has a value."],
            [<><Code>is_active</Code>, <Code>not is_active</Code>, <Code>active</Code>, <Code>inactive</Code></>, "True / false columns."],
            [<Code>joined_on before 2020-01-01</Code>, "Dates: before and after."],
            [<><Code>salary &gt; 5000 and city paris</Code></>, "Both must be true."],
            [<Code>city paris or city delhi</Code>, "Either can be true."],
          ]}
        />
        <List
          items={[
            <>Text comparisons ignore capital letters, so <Code>paris</Code> matches <Code>Paris</Code>.</>,
            <>If you mix <Code>and</Code> and <Code>or</Code>, groups of <Code>and</Code> are kept together: <Code>a and b or c</Code> means (a and b) or c.</>,
            <>A number written for a number column must really be a number. Otherwise you get a clear error and nothing runs.</>,
          ]}
        />
      </Section>

      {/* ---------- 4 ---------- */}
      <Section id="g-add" title="4. Adding a row">
        <P>Start with <Code>add</Code>, <Code>insert</Code>, <Code>create</Code> or <Code>new</Code>, then write each column name followed by its value.</P>
        <Table
          head={["You type", "What happens"]}
          rows={[
            [<Code>add emp_id 20 first_name sara salary 4500</Code>, "Adds one row with those values."],
            [<Code>insert first_name John Smith city new york</Code>, "Multi-word values work. They stop at the next column name."],
            [<Code>add first_name "Mary Ann" salary 5k</Code>, "Quotes keep text exactly. 5k means 5000."],
            [<Code>create user named priya salary 9000</Code>, <><Code>named</Code> / <Code>called</Code> fills the name column.</>],
            [<Code>add first_name = bob, salary = 300</Code>, "Equals signs and commas are fine."],
            [<Code>add first_name x is_active</Code>, "A true/false column with no value means true."],
            [<Code>add first_name x joined_on today</Code>, "Dates can be today or now."],
            [<Code>add first_name x city null</Code>, "Stores an empty value."],
          ]}
        />
        <List
          items={[
            <>Columns you skip are left to the database's default (usually empty). An auto-numbered ID fills itself in.</>,
            <>An unknown column name is reported with a suggestion: "Did you mean first_name?"</>,
            <>One row per command.</>,
          ]}
        />
      </Section>

      {/* ---------- 5 ---------- */}
      <Section id="g-update" title="5. Updating rows">
        <P>
          Start with <Code>set</Code>, <Code>change</Code>, <Code>update</Code>, <Code>modify</Code> or <Code>edit</Code>. Say the column, the rows, and the new value (after <Code>to</Code> or <Code>=</Code>).
        </P>
        <Table
          head={["You type", "What happens"]}
          rows={[
            [<Code>set salary of 13 to 5000</Code>, "Row 13 gets salary 5000."],
            [<Code>change salary for nirbhay to 6000</Code>, "The row named nirbhay. If several match you choose one (section 7)."],
            [<Code>change nirbhay's salary to 6000</Code>, "Same, said the natural way."],
            [<Code>set salary to 5000 where id 13</Code>, "Condition at the end."],
            [<Code>set salary 5000 where id 13</Code>, <>The word <Code>to</Code> is optional when there is no other "to".</>],
            [<Code>set salary of 13 to 5000 and city to delhi</Code>, "Change several columns of one row."],
            [<Code>set first_name of 13 to John Smith</Code>, "Multi-word values keep their capitals."],
            [<Code>set salary to 100 where salary &lt; 50</Code>, "Every row that matches, after a warning (section 8)."],
            [<Code>set all salaries to 5000</Code>, "Every row, after a warning."],
            [<Code>set is_active of 13 to yes</Code>, "True/false columns."],
            [<Code>set city of 13 to null</Code>, "Clear a value."],
          ]}
        />
        <P><strong>Changing by an amount</strong></P>
        <Table
          head={["You type", "What happens"]}
          rows={[
            [<Code>increase salary of 13 by 500</Code>, "Adds 500. Also raise, boost, bump."],
            [<Code>decrease salary by 10% where city is paris</Code>, "Takes off 10%. Also reduce, lower, cut."],
            [<Code>raise everyone's salary by 5%</Code>, "Every row, after a warning."],
            [<Code>add 500 to salary of 13</Code>, "Same as increase."],
            [<Code>double salary of 13</Code>, "Also triple and halve."],
          ]}
        />
        <List
          items={[
            <>You must say which rows (an ID, a name, a condition, or <Code>all</Code>). Otherwise VerbaDB asks instead of changing everything.</>,
            <>The primary key column cannot be changed with a command.</>,
            <>Amount changes only work on number columns. Whole-number columns are rounded.</>,
            <>If the new value equals the old one you will see "0 rows were changed". That is normal.</>,
          ]}
        />
      </Section>

      {/* ---------- 6 ---------- */}
      <Section id="g-delete" title="6. Deleting rows">
        <P>Start with <Code>delete</Code>, <Code>remove</Code> or <Code>erase</Code> and say which rows, using the same conditions as in section 3.</P>
        <Table
          head={["You type", "What happens"]}
          rows={[
            [<Code>delete 13</Code>, "Deletes the row with ID 13. The safest way."],
            [<Code>delete nirbhay</Code>, "Deletes the row named nirbhay. If several match, you choose one."],
            [<Code>delete john smith</Code>, "Names with spaces work."],
            [<Code>delete 13, 14 and 15</Code>, "Deletes several IDs, after a warning."],
            [<Code>delete where salary &lt; 1000</Code>, "Deletes every matching row, after a warning showing how many."],
            [<Code>delete salary under 1000 and city paris</Code>, "Several conditions."],
            [<Code>delete inactive</Code>, "True/false shortcut, after a warning."],
            [<Code>delete all nirbhay</Code>, "Every row with that name, after a warning."],
            [<Code>delete all</Code>, <>Every row in the table, after a warning. Also <Code>truncate</Code>, <Code>clear</Code>, <Code>wipe the table</Code>.</>],
          ]}
        />
        <List
          items={[
            <>Every delete can be undone. Bulk deletes are limited in size (section 8).</>,
            <>If nothing matches you see "No matching record found" and nothing changes.</>,
            <><Code>drop table</Code> and <Code>drop database</Code> are blocked on purpose. To empty a table say <Code>delete all</Code>.</>,
          ]}
        />
      </Section>

      {/* ---------- 7 ---------- */}
      <Section id="g-same" title="7. Several rows with the same name">
        <P>
          Commands that point at a single row by ID or name (<Code>delete nirbhay</Code>, <Code>set salary of nirbhay to 5000</Code>) never guess. If more than one row matches,
          nothing is changed and a window lists every match with all its columns.
        </P>
        <List
          items={[
            <>Use the <strong>filter box</strong> to narrow the list by any value.</>,
            <>Click <strong>Delete this one</strong> (or <strong>Update this one</strong>) on the row you mean. Only that row changes.</>,
            <><strong>Cancel</strong> closes the window without changing anything.</>,
            <>The list shows up to 100 rows. If more match, you are asked to be more specific, for example with the ID.</>,
          ]}
        />
        <Callout kind="info">
          Rule of thumb: an ID or a name means <strong>one row</strong> (you pick if there are several). A wider condition such as <Code>where salary &lt; 1000</Code>, a list of IDs, or the word <Code>all</Code> means <strong>many rows</strong> and always shows a warning first.
        </Callout>
      </Section>

      {/* ---------- 8 ---------- */}
      <Section id="g-all" title='8. "All" and bulk changes'>
        <P>
          When a command can change many rows (<Code>all</Code>, <Code>every</Code>, <Code>everything</Code>, a wide condition, or a list of IDs), VerbaDB first counts the rows and shows a red warning
          with the exact command. Nothing runs until you click <strong>Yes, run it</strong>.
        </P>
        <Table
          head={["Size limit", "Why"]}
          rows={[
            ["Bulk delete: up to 20,000 rows", "Undo can restore this many rows safely."],
            ["Bulk update: up to 2,000 rows", "Undo restores each row one by one."],
            ["Bulk update needs a primary key", "Without one, Undo cannot tell the rows apart, so it refuses."],
          ]}
        />
        <Callout kind="warn">
          Above these limits VerbaDB refuses and changes nothing. Take a backup and use your own SQL tool for jobs that big.
        </Callout>
      </Section>

      {/* ---------- 9 ---------- */}
      <Section id="g-columns" title="9. Tables and columns">
        <P><strong>Add a column</strong>: <Code>add column</Code>, then the name, then an optional type.</P>
        <Table
          head={["You type", "What happens"]}
          rows={[
            [<Code>add column city</Code>, "Adds a text column (no type given)."],
            [<Code>add column age int</Code>, "A whole-number column."],
            [<Code>add column nickname varchar(100)</Code>, "Text up to 100 characters."],
            [<Code>add column notes long text</Code>, "Unlimited text."],
            [<Code>add column rating decimal</Code>, "A decimal number such as 4.75."],
            [<Code>add column vip boolean default true</Code>, "True/false with a default."],
            [<Code>add column score number not null default 0</Code>, "Required, starting at 0."],
            [<Code>add column joined at timestamp</Code>, <>Two words become <Code>joined_at</Code>.</>],
          ]}
        />
        <Table
          head={["Say", "Becomes"]}
          rows={[
            ["text, string, varchar, varchar(n)", "Text (VARCHAR 255, or the length you give)"],
            ["long text, notes, paragraph", "TEXT (unlimited)"],
            ["int, integer, number, whole", "INT"],
            ["bigint", "BIGINT"],
            ["decimal, money, price, amount", "DECIMAL(12,2)"],
            ["float, double, real", "Floating-point number"],
            ["boolean, bool, flag", "BOOLEAN"],
            ["date, time, datetime, timestamp", "DATE, TIME, TIMESTAMP"],
            ["uuid, json", "UUID / JSON where the database supports it"],
          ]}
        />
        <P><strong>Drop a column</strong>: <Code>drop column city</Code> (also <Code>delete column</Code> / <Code>remove column</Code>). A warning appears first. VerbaDB saves every value so <strong>Undo recreates the column with its values</strong>.</P>
        <P><strong>Rename a column</strong>: <Code>rename column city to town</Code> or <Code>rename city to town</Code>.</P>
        <P><strong>Rename the open table</strong>: <Code>rename table employees to staff</Code>, <Code>rename this table to staff</Code> or <Code>rename employees to staff</Code>.</P>
        <List
          items={[
            <>Only the table that is open can be renamed. To rename another table, open its tab first.</>,
            <>The new name uses letters, numbers and underscores. Two or three words become one name: <Code>team members</Code> → <Code>team_members</Code>.</>,
            <>A name that another table already uses is refused.</>,
            <>Undo renames it back, and your Undo history stays intact. The tab at the bottom updates by itself.</>,
            <>Other software that still uses the old table name will need updating.</>,
          ]}
        />
        <List
          items={[
            <>The primary key column and a table's only column cannot be dropped.</>,
            <>Dropping is limited to tables of 5,000 rows or fewer so Undo can restore it.</>,
            <>Undo restores the name, type and values, but not defaults, constraints or indexes.</>,
            <>Column names use letters, numbers and underscores. A misspelt type word is caught ("Did you mean integer?").</>,
          ]}
        />
      </Section>

      {/* ---------- 10 CLEAN-UP ---------- */}
      <Section id="g-clean" title="10. Cleaning up data">
        <P><strong>Uppercase, lowercase and trim a text column</strong></P>
        <Table
          head={["You type", "What happens"]}
          rows={[
            [<Code>uppercase first_name</Code>, "Every value in the column becomes CAPITALS. Also: make first_name uppercase, convert first_name to uppercase."],
            [<Code>lowercase email</Code>, "Every value becomes small letters. Also: lower email."],
            [<Code>trim email</Code>, "Removes spaces at the start and end. Also: trim spaces in email, remove spaces from email."],
            [<><Code>ltrim email</Code> / <Code>rtrim email</Code></>, "Removes spaces only at the start (left) or only at the end (right)."],
            [<Code>uppercase first_name of 3</Code>, "Just one row. Also: set city of 3 to uppercase."],
            [<Code>lowercase email where city is paris</Code>, "Only the rows that match a condition."],
            [<Code>uppercase first_name and city</Code>, "Several columns in one command."],
          ]}
        />
        <List
          items={[
            <>Only values that would <strong>actually change</strong> are touched. If everything is already uppercase you get "Nothing to change", and nothing is written.</>,
            <>A whole column (or many rows) shows the red warning with the exact count first, like any other many-row change. One row picked by ID or name runs straight away.</>,
            <>Undo puts every old value back. Like other many-row changes, this needs a primary key and is limited to 2,000 changed rows.</>,
            <>These work on <strong>text</strong> columns only. Trim removes ordinary spaces, not tabs or line breaks.</>,
            <>To store the word itself, quote it: <Code>set city of 3 to "uppercase"</Code>.</>,
            <><Code>lower salary by 10%</Code> still means "decrease the salary", because salary is a number column.</>,
          ]}
        />
        <P><strong>Find and remove duplicates</strong></P>
        <Table
          head={["You type", "What happens"]}
          rows={[
            [<Code>find duplicates in email</Code>, "Shows every row whose email appears more than once, grouped together. Also: show duplicate emails, list duplicates of email."],
            [<Code>count duplicates in email</Code>, "How many rows share their email with another row. Also: how many duplicate emails."],
            [<Code>find duplicates in first_name and city</Code>, "Rows that match on the combination of both columns."],
            [<Code>find duplicate rows</Code>, "Rows that are identical in every column except the ID."],
            [<Code>find duplicates in email where city is paris</Code>, "Only compare the rows that match a condition."],
            [<Code>delete duplicates in email</Code>, "Keeps the first copy (lowest ID) and deletes the extra ones, after a red warning that shows how many."],
          ]}
        />
        <List
          items={[
            <>Capital letters are ignored in text columns, so <Code>SARA@x.com</Code> and <Code>sara@x.com</Code> count as the same.</>,
            <>Empty (NULL) values are never treated as duplicates of each other.</>,
            <>Deleting duplicates needs a primary key so VerbaDB knows which copy to keep. It is undoable like any other delete.</>,
            <>Tip: run <Code>trim</Code> and <Code>lowercase</Code> on the column first. Hidden spaces and capitals often hide duplicates, and then <Code>find duplicates</Code> shows more.</>,
          ]}
        />
      </Section>

      {/* ---------- 11 HASHING ---------- */}
      <Section id="g-hash" title="11. Hashing, salting and verifying">
        <P>
          A <strong>hash</strong> is a one-way fingerprint of a value. It is what you should store instead of a real password: the original text can't be read back from it, but you can check
          later whether a typed password matches. VerbaDB can create hashes while you add or change rows, convert a whole column of plain text into hashes, and verify a password against a stored hash.
          The work is done on your own computer. The secret is never sent anywhere except as a hash into your database.
        </P>
        <P><strong>Hash while adding or changing a row</strong></P>
        <Table
          head={["You type", "What happens"]}
          rows={[
            [<Code>set password of 13 to hash "secret" with bcrypt</Code>, "Stores a bcrypt hash. The salt is built into the result."],
            [<Code>add username sara password hash "secret" with argon2id</Code>, "A new row whose password is an argon2id hash."],
            [<Code>set password of 13 to secret hashed with sha256 salted</Code>, "A fast digest with a random salt (see below)."],
            [<Code>set password of 13 to sha256(secret)</Code>, <>Function style also works: <Code>md5(...)</Code>, <Code>sha512(...)</Code> and so on.</>],
            [<Code>set password of 13 to hash(secret, sha3-256)</Code>, "Another way to name the algorithm."],
            [<Code>set api_key of 13 to hash "k" with hmac sha256 key "my-key"</Code>, "A keyed hash (HMAC)."],
          ]}
        />
        <P><strong>Hash a column that already holds plain text</strong></P>
        <Table
          head={["You type", "What happens"]}
          rows={[
            [<Code>hash password of 13 with bcrypt</Code>, "Replaces that row's readable password with its hash."],
            [<Code>hash all passwords with argon2id</Code>, "Every row, each hashed from its own value, with its own salt."],
            [<Code>hash password where city is paris with sha256 salted</Code>, "Only the rows that match."],
            [<Code>hash password of nirbhay with bcrypt cost 14</Code>, "Choose the cost."],
          ]}
        />
        <List
          items={[
            <>Each row is hashed from <strong>its own current value</strong>. Empty values and values that already look hashed are skipped, so nothing is hashed twice.</>,
            <>A warning explains that hashing is one-way and shows how many rows will change. Nothing runs until you confirm.</>,
            <>The table needs a primary key. Limits per command: 500 rows for slow password hashes, 5,000 rows for fast digests.</>,
            <>Undo puts the old readable values back, but only for this session. Keep a backup.</>,
          ]}
        />
        <P><strong>Check a password against a stored hash (read-only)</strong></P>
        <Table
          head={["You type", "What happens"]}
          rows={[
            [<Code>verify password of 13 is "secret"</Code>, "Shows ✓ matches or ✗ does not match. The algorithm is detected automatically."],
            [<Code>check password of sara matches "secret" with bcrypt</Code>, "Same, naming the algorithm."],
            [<Code>verify password of 13 is secret with sha256 salt suffix pepper "p"</Code>, "For salted or peppered fast digests, repeat the same settings."],
          ]}
        />
        <P><strong>Algorithms you can use</strong></P>
        <Table
          head={["Type", "Say", "Use it for"]}
          rows={[
            ["Password hashes (recommended)", <><Code>argon2id</Code>, <Code>bcrypt</Code>, <Code>scrypt</Code>, <Code>pbkdf2</Code> (also <Code>pbkdf2-sha512</Code>), <Code>argon2i</Code>, <Code>argon2d</Code></>, "Storing passwords. Slow on purpose, salted automatically."],
            ["Fast digests", <><Code>sha256</Code>, <Code>sha512</Code>, <Code>sha384</Code>, <Code>sha224</Code>, <Code>sha3-256</Code> (also 224/384/512), <Code>blake3</Code>, <Code>blake2b</Code>, <Code>blake2s</Code>, <Code>keccak256</Code>, <Code>ripemd160</Code>, <Code>sha512-256</Code></>, "Checksums, fingerprints, de-duplication. Not for passwords."],
            ["Broken digests", <><Code>md5</Code>, <Code>sha1</Code></>, "Only for matching old data. Never for passwords."],
            ["Keyed hashes", <><Code>hmac sha256</Code>, <Code>hmac sha512</Code>, <Code>hmac sha1</Code>, <Code>hmac md5</Code>, <Code>hmac sha384</Code></>, "Signatures that need a secret key: add key \"...\"."],
          ]}
        />
        <P>Names are forgiving: <Code>SHA-256</Code>, <Code>sha_256</Code>, <Code>sha 256</Code>, <Code>argon2</Code> (= argon2id) and <Code>blowfish</Code> (= bcrypt) all work. If you don't name an algorithm, VerbaDB asks. It never picks one for you.</P>

        <P><strong>Salt, pepper and settings</strong></P>
        <Table
          head={["Add this", "Meaning"]}
          rows={[
            [<><Code>salted</Code> or <Code>with salt</Code></>, "A random salt, different for every value, so identical passwords get different hashes. Fast digests only. Password hashes always salt themselves."],
            [<Code>salt length 32</Code>, "Salt size in bytes (8 to 64). The default is 16."],
            [<><Code>salt prefix</Code> / <Code>salt suffix</Code></>, "Put the salt before (default) or after the password when hashing."],
            [<Code>salt "fixed text"</Code>, "Use your own salt. The same salt for every row is weaker, so a random salt is better."],
            [<Code>salt in password_salt</Code>, "Store the salt in a column you name."],
            [<Code>pepper "secret"</Code>, "A secret kept outside the database. The password is first run through HMAC-SHA256 with the pepper. You must give the same pepper to verify."],
            [<Code>key "secret"</Code>, "The key for an HMAC."],
            [<><Code>cost 12</Code> / <Code>rounds 12</Code></>, "bcrypt (4 to 15) and scrypt (10 to 17, a power of two)."],
            [<Code>iterations 600000</Code>, "pbkdf2 rounds, or argon2 passes."],
            [<><Code>memory 64mb</Code>, <Code>parallelism 2</Code></>, "argon2 memory (kb / mb / gb) and lanes."],
            [<><Code>as base64</Code>, <Code>as hex</Code>, <Code>as base64url</Code></>, "Output format for fast digests (hex is the default)."],
          ]}
        />
        <Table
          head={["Algorithm", "Default settings"]}
          rows={[
            ["bcrypt", "cost 12"],
            ["argon2id / argon2i / argon2d", "memory 19,456 KiB, 2 passes, 1 lane"],
            ["scrypt", "cost 15 (N = 32,768), r = 8, p = 1"],
            ["pbkdf2-sha256 / sha512 / sha1", "600,000 / 210,000 / 1,300,000 iterations"],
          ]}
        />
        <P><strong>Where the salt is stored</strong></P>
        <List
          items={[
            <>Password hashes (argon2, bcrypt, scrypt, pbkdf2) put the salt and settings <strong>inside the stored text</strong>, so one column is enough.</>,
            <>For a salted fast digest, VerbaDB fills a salt column automatically if your table has one called <Code>&lt;column&gt;_salt</Code> (such as <Code>password_salt</Code>) or just <Code>salt</Code>. Without one, the salt is stored inside the value like <Code>$sha256$s=...$digest</Code>.</>,
            <>Undo restores the salt column together with the hash.</>,
          ]}
        />
        <List
          items={[
            <>Put passwords in <strong>quotes</strong> when they contain spaces or special characters: <Code>hash "my p@ss word" with bcrypt</Code>. To type a quote inside, double it: <Code>"it's ""ok"""</Code>.</>,
            <>One typed hash is one fixed value, so it can't be used on many rows at once. To hash many rows, use <Code>hash &lt;column&gt; ...</Code> so each row gets its own salt.</>,
            <>bcrypt reads only the first 72 bytes of a password. Longer values are refused, or add a pepper.</>,
            <>The column must hold text. Hashes are text, not numbers.</>,
            <>The secret you type stays visible in the command bar until the command finishes. It is cleared after a successful run and never written to the Debug log. Statements that contain readable old values are hidden in the log when you Undo.</>,
          ]}
        />
        <Callout kind="warn">
          Hashing is <strong>not encryption</strong>: a hash can't be turned back into the original. Use argon2id, bcrypt, scrypt or pbkdf2 for passwords. MD5, SHA-1 and plain SHA-256 are far too fast. Test a new hash format with your login code before converting production data, and keep a backup.
        </Callout>
      </Section>

      {/* ---------- 10 ---------- */}
      <Section id="g-undo" title="12. Undo and Redo">
        <P>Use the curved arrows at the top left, or type <Code>undo</Code> / <Code>redo</Code>.</P>
        <Table
          head={["Action", "Undo does"]}
          rows={[
            ["Add a row", "Deletes that row."],
            ["Update rows (any number of columns)", "Puts every old value back."],
            ["Delete a row or many rows", "Inserts them again."],
            ["Add a column", "Drops it."],
            ["Drop a column", "Recreates it and restores its values."],
            ["Rename a column", "Renames it back."],
          ]}
        />
        <List
          items={[
            <>Viewing and searching are read-only and have nothing to undo.</>,
            <>History is kept per table and cleared when you switch tables, disconnect or close the app.</>,
            <>If Undo or Redo stops halfway (for example the connection drops), it tells you which step failed. Click the arrow again to continue from that step.</>,
            <>If other people change the same rows while you work, Undo may not match their changes. VerbaDB warns you when it detects this.</>,
          ]}
        />
        <Callout kind="warn">Undo is a safety net, not a backup. It only knows about changes made in this session through VerbaDB.</Callout>
      </Section>

      {/* ---------- 11 ---------- */}
      <Section id="g-safety" title="13. Built-in safety rules">
        <Table
          head={["Situation", "What VerbaDB does"]}
          rows={[
            ["An ID or name matches several rows", "Nothing runs. You choose one row from a list."],
            ["A command could change many rows", "Counts them, shows a red warning with the exact command, waits for your confirmation."],
            ["Drop a column", "Red warning first. Values are saved for Undo."],
            ["Drop the primary key, drop a table or database", "Blocked."],
            ["Too many rows for Undo to restore", "Blocked. Nothing is changed."],
            ["Unknown column, bad number, unclear command", "A clear message with a suggestion. Nothing is changed."],
            ["A one-row command", "Limited to exactly one row at the database level, even if the table has duplicates."],
            ["Values with quotes or special characters", "Escaped safely. Typed text can never run as SQL."],
          ]}
        />
        <P>
          These guards help, but you remain responsible for every command. Read the command shown in the warning window before you confirm, and check which database and table you are connected to.
        </P>
      </Section>

      {/* ---------- 12 ---------- */}
      <Section id="g-cheat" title="14. Cheat sheet">
        <Table
          head={["I want to...", "Type"]}
          rows={[
            ["See everything", <Code>show all</Code>],
            ["Find someone", <Code>find sara</Code>],
            ["See the top earners", <Code>top 5 by salary</Code>],
            ["Count rows", <Code>how many employees</Code>],
            ["Average of a column", <Code>average salary by city</Code>],
            ["Add a person", <Code>add emp_id 20 first_name sara salary 4500</Code>],
            ["Change one salary", <Code>set salary of 20 to 4800</Code>],
            ["Change two things", <Code>set salary of 20 to 4800 and city to delhi</Code>],
            ["Give everyone a raise", <Code>increase salary by 10% for all</Code>],
            ["Fix many rows", <Code>set is_active to false where salary &lt; 1000</Code>],
            ["Delete one person", <Code>delete 20</Code>],
            ["Delete by condition", <Code>delete where city is paris</Code>],
            ["Empty the table", <Code>delete all</Code>],
            ["Add a column", <Code>add column city varchar(100)</Code>],
            ["Rename a column", <Code>rename column city to town</Code>],
            ["Remove a column", <Code>drop column city</Code>],
            ["Rename a table", <Code>rename table employees to staff</Code>],
            ["Find duplicate emails", <Code>find duplicates in email</Code>],
            ["Remove duplicate emails", <Code>delete duplicates in email</Code>],
            ["Capitalise a column", <Code>uppercase first_name</Code>],
            ["Make a column lowercase", <Code>lowercase email</Code>],
            ["Remove stray spaces", <Code>trim email</Code>],
            ["Store a password safely", <Code>set password of 20 to hash "secret" with argon2id</Code>],
            ["Hash a whole column", <Code>hash all passwords with bcrypt</Code>],
            ["Check a password", <Code>verify password of 20 is "secret"</Code>],
            ["Reverse my last change", <Code>undo</Code>],
          ]}
        />
      </Section>

      {/* ---------- 13 ---------- */}
      <Section id="g-errors" title="15. Messages you may see">
        <Table
          head={["Message", "What it means / what to do"]}
          rows={[
            ["I don't know the word \"...\". Did you mean ...?", "A command word looks misspelt."],
            ["I don't see a column called \"...\"", "Check the name in the grid header. Suggestions and the column list are shown."],
            ["\"x\" is not a number, but column ... holds numbers", "Use digits for number columns."],
            ["Which rows? / Which rows should I delete?", "Add an ID, a name, a condition or the word all."],
            ["I couldn't tell what to change", <>Say the column and the new value: <Code>set salary of 13 to 5000</Code>.</>],
            ["No matching record found", "Nothing matched. Nothing was changed."],
            ["Safety Block: ...", "VerbaDB refused to protect your data. The message says why. Nothing was changed."],
            ["0 rows were changed", "The row matched but the value was already the same."],
            ["... is the primary key", "ID columns cannot be changed or dropped from here."],
            ["Nothing to change: every value in ... is already uppercase", "Every value already looks like that. Nothing was written."],
            ["... isn't a text column, so I can't uppercase it", "Uppercase, lowercase and trim only work on text columns."],
            ["Duplicates of which column?", <>Name the column: <Code>find duplicates in email</Code>.</>],
            ["A table called \"x\" already exists", "Pick a different name for the table."],
            ["\"x\" is a different table", "Open that table's tab at the bottom first, then rename it."],
            ["Which hashing algorithm?", <>Name one: <Code>hash "secret" with bcrypt</Code>.</>],
            ["... creates and stores its own random salt", "Remove the salt option. bcrypt, argon2, scrypt and pbkdf2 salt automatically."],
            ["... needs a key", <>HMAC needs: <Code>with hmac sha256 key "my-key"</Code>.</>],
            ["... can't store a hash", "Pick a text column for the hash."],
            ["... many rows would all get the same hash and salt", <>Use <Code>hash &lt;column&gt; where ... with bcrypt</Code> so each row is hashed from its own value.</>],
            ["Nothing to hash: ... already look hashed", "Those values are empty or are already hashes. Nothing was changed."],
            ["✗ does not match", "The password, pepper, salt position or algorithm differs from what was used when hashing."],
            ["Undo stopped at step X", "Something failed midway. Fix the cause (for example reconnect) and click Undo again to continue."],
          ]}
        />
      </Section>

      {/* ---------- 14 ---------- */}
      <Section id="g-limits" title="16. What is not supported yet">
        <List
          items={[
            <>Raw SQL that changes data. Only plain-English commands and read-only <Code>select</Code> statements are accepted.</>,
            <>Creating or dropping tables and databases, joins, and commands that span more than one table. (Renaming the open table is supported.)</>,
            <>Changing a column's type, adding several rows in one command, and editing the primary key.</>,
            <>Reversible encryption (AES and similar). Hashing is one-way by design.</>,
            <>One command changes one table. Updates can set several columns at once.</>,
            <>Very large changes: above the size limits in section 8 and section 9 VerbaDB refuses rather than risk an Undo that cannot restore everything.</>,
          ]}
        />
        <P>
          No translator can be perfect: if a sentence is ambiguous VerbaDB asks or refuses rather than guessing. For anything not listed here, use your database's own tools, and always take a backup first.
        </P>
      </Section>
    </div>
  );
}
