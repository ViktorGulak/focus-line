class CaptcaService {
    public randomCode(length = 5): string {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // без похожих 0/O/1/I
        let out = "";
        for (let i = 0; i < length; i++) {
          out += chars[Math.floor(Math.random() * chars.length)];
        }
        return out;
    }

    private escapeXml(s: string): string {
        return s
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&apos;");
    }

    public buildSvg(code: string): string {
        const width = 140;
        const height = 48;
        const chars = code.split("");
        const fontSize = 34;
      
        const letters = chars
          .map((ch, i) => {
            const x = 16 + i * 24 + (Math.random() * 6 - 3);
            const y = 34 + (Math.random() * 8 - 4);
            const rotate = (Math.random() * 30 - 15).toFixed(1);
            const color = i % 2 === 0 ? "#2b2620" : "#b5653a";
            return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${fontSize}"
              font-family="Manrope, Arial, sans-serif" font-weight="700"
              fill="${color}" transform="rotate(${rotate} ${x.toFixed(1)} ${y.toFixed(1)})">${this.escapeXml(ch)}</text>`;
          })
          .join("");
      
        const noiseLines = Array.from({ length: 4 })
          .map(() => {
            const x1 = Math.random() * width;
            const y1 = Math.random() * height;
            const x2 = Math.random() * width;
            const y2 = Math.random() * height;
            return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
              stroke="#cfc2b0" stroke-width="1.2" opacity="0.7" />`;
          })
          .join("");
      
        const noiseDots = Array.from({ length: 20 })
          .map(() => {
            const cx = Math.random() * width;
            const cy = Math.random() * height;
            const r = Math.random() * 1.5 + 0.5;
            return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}"
              fill="#b5653a" opacity="0.35" />`;
          })
          .join("");
      
        return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
          <rect width="${width}" height="${height}" fill="#f3ede4" rx="6" />
          ${noiseLines}
          ${noiseDots}
          ${letters}
        </svg>`;
    }

}

export  const captcha = new CaptcaService();
  
  