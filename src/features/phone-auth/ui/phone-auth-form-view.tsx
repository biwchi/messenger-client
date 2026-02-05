interface Props {
  title: string
  description: React.ReactNode
  children: React.ReactNode
}

export function PhoneAuthFormView({
  description,
  children,
  title,
}: Props) {
  return (
    <div>
      <div className="mb-8 text-center">
        <h1
          className="text-2xl font-bold mb-1"
        >
          {title}
        </h1>

        <p className="text-sm text-muted-foreground">
          {description}
        </p>
      </div>

      {children}
    </div>
  )
}
