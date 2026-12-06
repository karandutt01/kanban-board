interface BoardHeaderProps {
  title: string
}

function BoardHeader({ title }: BoardHeaderProps) {
  return (
    <>
      <div className='flex justify-between items-center p-2 border-b border-gray-300 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h1 className='text-2xl font-bold'>{title}</h1>
          <p>Manage your tasks and track progress</p>
        </div>
        <button className='w-fit bg-blue-600 text-white rounded px-3 py-2 cursor-pointer hover:bg-blue-700'>
          Add Column
        </button>
      </div>

    </>
  )
}

export default BoardHeader