/** 临时任务入口，`pnpm run:task` 改这里试东西 */
async function main(): Promise<void> {
  // noop
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
