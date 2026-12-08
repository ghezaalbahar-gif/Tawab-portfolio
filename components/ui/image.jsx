export default function Image({ src, alt = '', fill = false, priority, sizes, ...props }) {
  const imageStyle = fill
    ? { position: 'absolute', inset: 0, width: '100%', height: '100%', ...props.style }
    : props.style
  return <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" {...props} style={imageStyle} />
}
