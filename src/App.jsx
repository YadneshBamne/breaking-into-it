import React, { useState } from 'react';
import { Highlight, themes } from 'prism-react-renderer';

// Static documents data - Add/Edit documents here
const documentsData = [
  {
    id: 1,
    title: "coa ka quwstion",
    content: `.model small
.data
msg db 0Dh, 0Ah, '-- OF DF IF TF SF ZF -- AF -- PF -- CF $'
newl db 0Dh, 0Ah, '$'
flag dw ?

.code
start:
    mov ax, @data
    mov ds, ax
    
    lea dx, msg
    mov ah, 09h
    int 21h
    
    lea dx, newl
    mov ah, 09h
    int 21h
    
    cli
    sti
    std
    
    pushf
    pop bx
    mov flag, bx
    mov cx, 16
    mov bx, 8000h       ; Start from MSB (bit 15)
    
loops:
    mov ax, flag
    and ax, bx
    jnz one
    
    ; Display '0' for cleared bit
    mov dl, 30h         ; '0'
    mov ah, 02h
    int 21h
    jmp space
    
one:
    ; Display '1' for set bit
    mov dl, 31h         ; '1'
    mov ah, 02h
    int 21h

space:
    ; Add space between bits
    mov dl, ' '
    mov ah, 02h
    int 21h
    
    ; Move to next bit
    ror bx, 1
    loop loops

    ; Exit program
    mov ah, 4Ch
    int 21h
end start
`,
    language: "java"
  },
  {
    id: 2,
    title: "coa next qn",
content: `.model small
.data
msg db 0Dh, 0Ah, '-- OF DF IF TF SF ZF -- AF -- PF -- CF $'
newl db 0Dh, 0Ah, '$'
flag dw ?

.code
start:
    mov ax, @data
    mov ds, ax
    
    lea dx, msg
    mov ah, 09h
    int 21h
    
loops:
    mov ax, flag
    and ax, bx
    jnz one
    
    ; Display '0' for cleared bit
    mov dl, 30h         ; '0'
    mov ah, 02h
    int 21h
    jmp space
end start
`,
    language: "jsx"
  },
  {
    id: 3,
    title: "and so onn",
    content: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #1e1e1e;
  color: #ffffff;
}

.button {
  padding: 10px 20px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.button:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}`,
    language: "css"
  },
];

function App() {
  const [activeDocId, setActiveDocId] = useState(documentsData[0]?.id || 1);
  const activeDoc = documentsData.find(doc => doc.id === activeDocId);

  return (
    <div className="flex h-screen bg-[#1e1e1e] text-white font-sans">
      {/* Left Sidebar with App Icons */}
      <div className="w-[58px] bg-[#2d2d2d] flex flex-col items-center py-2 border-r border-[#1a1a1a]">
        {/* Top Apps */}
        <div className="flex flex-col items-center space-y-1 flex-1">
          {/* LibreOffice Impress Icon */}
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center hover:bg-[#3d3d3d] cursor-pointer transition-colors">
            <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.18l6.84 3.8L12 11.78 5.16 7.98 12 4.18z"/>
            </svg>
          </div>

          {/* Firefox Icon */}
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 via-purple-500 to-blue-500 flex items-center justify-center hover:bg-[#3d3d3d] cursor-pointer transition-colors relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-orange-500 to-purple-600 rounded-lg"></div>
            <svg className="w-7 h-7 text-white relative z-10" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="9"/>
            </svg>
          </div>

          {/* Thunderbird Icon */}
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center hover:bg-[#3d3d3d] cursor-pointer transition-colors">
            <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
          </div>

          {/* Files Icon */}
          <div className="w-12 h-12 rounded-lg bg-[#444444] flex items-center justify-center hover:bg-[#3d3d3d] cursor-pointer transition-colors">
            <svg className="w-7 h-7 text-[#b8b8b8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
            </svg>
          </div>

          {/* Rhythmbox Icon */}
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-400 to-yellow-500 flex items-center justify-center hover:bg-[#3d3d3d] cursor-pointer transition-colors">
            <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10"/>
              <circle cx="12" cy="12" r="3" fill="#1e1e1e"/>
            </svg>
          </div>

          {/* Writer Icon */}
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center hover:bg-[#3d3d3d] cursor-pointer transition-colors">
            <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="8" y1="13" x2="16" y2="13"/>
              <line x1="8" y1="17" x2="16" y2="17"/>
            </svg>
          </div>

          {/* App Store Icon */}
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center hover:bg-[#3d3d3d] cursor-pointer transition-colors">
            <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5Z"/>
            </svg>
          </div>

          {/* Help Icon */}
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center hover:bg-[#3d3d3d] cursor-pointer transition-colors">
            <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/>
            </svg>
          </div>

          {/* Text Editor Icon (Active) */}
          <div className="w-12 h-12 rounded-lg bg-[#444444] flex items-center justify-center border-l-2 border-orange-500 cursor-pointer transition-colors">
            <svg className="w-7 h-7 text-[#f5f5f5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </div>
        </div>

        {/* Bottom Icons */}
        <div className="flex flex-col items-center space-y-1 mb-2">
          <div className="w-12 h-12 rounded-lg bg-[#3d3d3d] flex items-center justify-center hover:bg-[#4d4d4d] cursor-pointer transition-colors">
            <svg className="w-7 h-7 text-[#b8b8b8]" viewBox="0 0 24 24" fill="currentColor">
              <rect x="2" y="5" width="20" height="14" rx="2"/>
            </svg>
          </div>
          <div className="w-12 h-12 rounded-lg bg-[#3d3d3d] flex items-center justify-center hover:bg-[#4d4d4d] cursor-pointer transition-colors">
            <svg className="w-7 h-7 text-[#b8b8b8]" viewBox="0 0 24 24" fill="currentColor">
              <rect x="2" y="5" width="20" height="14" rx="2"/>
            </svg>
          </div>
          <div className="w-12 h-12 rounded-lg flex items-center justify-center hover:bg-[#3d3d3d] cursor-pointer transition-colors">
            <svg className="w-8 h-8 text-orange-500" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="5" cy="12" r="2.5"/>
              <circle cx="19" cy="12" r="2.5"/>
              <circle cx="12" cy="5" r="2.5"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Menu Bar */}
        <div className="h-12 bg-[#353535] flex items-center justify-between px-4 border-b border-[#1a1a1a]">
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-3 py-1 hover:bg-[#404040] rounded text-sm text-gray-200 transition-colors">
              <span>Open</span>
              <svg className="w-3 h-3" viewBox="0 0 12 12" fill="currentColor">
                <path d="M2 4l4 4 4-4z"/>
              </svg>
            </button>
            <button disabled className="p-1.5 rounded transition-colors opacity-50 cursor-not-allowed">
              <svg className="w-4 h-4 text-gray-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <line x1="12" y1="8" x2="12" y2="16"/>
                <line x1="8" y1="12" x2="16" y2="12"/>
              </svg>
            </button>
          </div>
          <div className="text-sm text-gray-200 font-medium">{activeDoc?.title || 'No Document'}</div>
          <div className="flex items-center space-x-1">
            <button className="p-2 hover:bg-[#404040] rounded-full transition-colors">
              <svg className="w-4 h-4 text-gray-200" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
                <line x1="12" y1="16" x2="12" y2="12" stroke="currentColor" strokeWidth="2"/>
                <circle cx="12" cy="8" r="1"/>
              </svg>
            </button>
            <button className="p-2 hover:bg-[#404040] rounded-full transition-colors">
              <svg className="w-4 h-4 text-gray-200" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="5" r="1.5"/>
                <circle cx="12" cy="12" r="1.5"/>
                <circle cx="12" cy="19" r="1.5"/>
              </svg>
            </button>
            <button className="p-2 hover:bg-[#404040] rounded-full transition-colors">
              <svg className="w-4 h-4 text-gray-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
            <button className="p-2 hover:bg-[#404040] rounded-full transition-colors">
              <svg className="w-4 h-4 text-gray-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
              </svg>
            </button>
            <button className="p-2 hover:bg-red-600 rounded-full transition-colors">
              <svg className="w-4 h-4 text-gray-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Document Tabs */}
        {documentsData.length > 1 && (
          <div className="bg-[#2d2d2d] flex items-center px-2 py-1 border-b border-[#1a1a1a] overflow-x-auto">
            {documentsData.map(doc => (
              <div
                key={doc.id}
                onClick={() => setActiveDocId(doc.id)}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-t cursor-pointer transition-colors ${
                  activeDocId === doc.id ? 'bg-[#242424] text-gray-200' : 'bg-transparent text-gray-400 hover:bg-[#353535]'
                }`}
              >
                <span className="text-xs whitespace-nowrap">{doc.title}</span>
              </div>
            ))}
          </div>
        )}

        {/* Text Editor Area with Syntax Highlighting */}
        <div className="flex-1 bg-[#242424] overflow-auto">
          {activeDoc?.language === "text" ? (
            <div className="w-full h-full text-gray-200 p-6 font-mono text-sm leading-relaxed whitespace-pre-wrap">
              {activeDoc?.content || 'No content available'}
            </div>
          ) : (
            <Highlight theme={themes.vsDark} code={activeDoc?.content || ''} language={activeDoc?.language || 'javascript'}>
              {({ style, tokens, getLineProps, getTokenProps }) => (
                <pre style={{ ...style, margin: 0, padding: '24px', background: '#242424', fontSize: '14px', lineHeight: '1.6' }}>
                  {tokens.map((line, i) => (
                    <div key={i} {...getLineProps({ line })}>
                      <span className="select-none text-gray-500 mr-4">{i + 1}</span>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </pre>
              )}
            </Highlight>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
