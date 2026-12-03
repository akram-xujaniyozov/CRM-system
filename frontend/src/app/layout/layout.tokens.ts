export const mainLayoutTokens = {
  root: 'flex h-screen w-full',
  wrapper: 'relative w-auto min-h-0 h-screen shrink-0',
  sidebarToggle:
    'absolute right-3 top-4 z-20 size-8 p-0 bg-transparent shadow-none text-dark-40 hover:bg-black/5 [&_svg]:size-5',
  main: 'flex-1 min-w-0 flex flex-col h-screen overflow-y-auto bg-neutral-10',
  header:
    'sticky top-0 z-10 flex h-14 shrink-0 items-center gap-3 border-b bg-neutral-10 px-7',
  headerToggle:
    'size-8 p-0 bg-transparent shadow-none text-dark-40 hover:bg-black/5 [&_svg]:size-5',
  headerTitle: 'text-base font-semibold',
  content: 'flex-1 min-w-0 px-7 py-6',
}
