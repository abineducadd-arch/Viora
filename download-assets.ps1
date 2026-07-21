
# ─── Create asset directories ───────────────────────────────────────────────
$base = "src\assets"
$dirs = @("hero","products","collections","journal","gemstones","lifestyle","banners","testimonials","icons","backgrounds")
foreach ($d in $dirs) {
    New-Item -ItemType Directory -Force -Path "$base\$d" | Out-Null
}

function Download-Image($url, $dest) {
    if (Test-Path $dest) {
        Write-Host "  [SKIP] $dest already exists" -ForegroundColor Gray
        return
    }
    try {
        Invoke-WebRequest -Uri $url -OutFile $dest -UseBasicParsing -TimeoutSec 60
        Write-Host "  [OK]   $dest" -ForegroundColor Green
    } catch {
        Write-Host "  [ERR]  $dest - $($_.Exception.Message)" -ForegroundColor Red
    }
}

Write-Host "`n=== Downloading Hero Images ===" -ForegroundColor Cyan
Download-Image "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2000&auto=format&fit=crop" "$base\hero\hero-main.jpg"
Download-Image "https://images.unsplash.com/photo-1588629737119-3540ebf5139a?q=80&w=2000&auto=format&fit=crop" "$base\hero\bespoke-hero.jpg"

Write-Host "`n=== Downloading Product Images ===" -ForegroundColor Cyan
# Ethereal Eternity (id:1) + many shared
Download-Image "https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=1200&auto=format&fit=crop" "$base\products\ethereal-eternity-01.jpg"
Download-Image "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop" "$base\products\diamond-band-01.jpg"
Download-Image "https://images.unsplash.com/photo-1599643478514-4a220268cc6a?q=80&w=1200&auto=format&fit=crop" "$base\products\luminous-halo-01.jpg"
# Horizon Band (id:3)
Download-Image "https://images.unsplash.com/photo-1588629737119-3540ebf5139a?q=80&w=1200&auto=format&fit=crop" "$base\products\horizon-band-01.jpg"
# Refined Band (id:4)
Download-Image "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1200&auto=format&fit=crop" "$base\products\refined-band-01.jpg"
# Celestial Solitaire (id:5) + Imperial High Jewelry (id:9)
Download-Image "https://images.unsplash.com/photo-1584347576571-081e64903328?q=80&w=1200&auto=format&fit=crop" "$base\products\celestial-solitaire-01.jpg"
# Aurora Pave (id:6) + Petite Pave (id:12)
Download-Image "https://images.unsplash.com/photo-1599643477874-5c866f5c5315?q=80&w=1200&auto=format&fit=crop" "$base\products\aurora-pave-01.jpg"
# Emerald Eternity (id:7)
Download-Image "https://images.unsplash.com/photo-1615655406736-b3f50ef90f9b?q=80&w=1200&auto=format&fit=crop" "$base\products\emerald-eternity-01.jpg"
# Sapphire Bridal Set (id:8)
Download-Image "https://images.unsplash.com/photo-1596740156385-e11de6071911?q=80&w=1200&auto=format&fit=crop" "$base\products\sapphire-bridal-01.jpg"
# Soleil Solitaire (id:11) additional
Download-Image "https://images.unsplash.com/photo-1599643478524-fb66f70362f7?q=80&w=1200&auto=format&fit=crop" "$base\products\soleil-solitaire-02.jpg"

Write-Host "`n=== Downloading Collection Images ===" -ForegroundColor Cyan
Download-Image "https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=2000&auto=format&fit=crop" "$base\collections\eternity-collection.jpg"
Download-Image "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2000&auto=format&fit=crop" "$base\collections\wedding-bands-collection.jpg"
Download-Image "https://images.unsplash.com/photo-1596740156385-e11de6071911?q=80&w=2000&auto=format&fit=crop" "$base\collections\bridal-collection.jpg"
Download-Image "https://images.unsplash.com/photo-1584347576571-081e64903328?q=80&w=2000&auto=format&fit=crop" "$base\collections\solitaire-collection.jpg"
Download-Image "https://images.unsplash.com/photo-1599643477874-5c866f5c5315?q=80&w=2000&auto=format&fit=crop" "$base\collections\pave-bands-collection.jpg"
Download-Image "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2000&auto=format&fit=crop" "$base\collections\high-jewelry-collection.jpg"
Download-Image "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2000&auto=format&fit=crop" "$base\collections\archive-collection.jpg"

Write-Host "`n=== Downloading Journal Images ===" -ForegroundColor Cyan
Download-Image "https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=1600&auto=format&fit=crop" "$base\journal\journal-cover-01.jpg"
Download-Image "https://images.unsplash.com/photo-1599643477874-5c866f5c5315?q=80&w=1600&auto=format&fit=crop" "$base\journal\journal-cover-02.jpg"
Download-Image "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1600&auto=format&fit=crop" "$base\journal\journal-cover-03.jpg"
Download-Image "https://images.unsplash.com/photo-1584347576571-081e64903328?q=80&w=1600&auto=format&fit=crop" "$base\journal\journal-cover-04.jpg"

Write-Host "`n=== Downloading Gemstone Images ===" -ForegroundColor Cyan
Download-Image "https://images.unsplash.com/photo-1615655406736-b3f50ef90f9b?q=80&w=800&auto=format&fit=crop" "$base\gemstones\emerald.jpg"
Download-Image "https://images.unsplash.com/photo-1596740156385-e11de6071911?q=80&w=800&auto=format&fit=crop" "$base\gemstones\sapphire.jpg"
Download-Image "https://images.unsplash.com/photo-1601297746146-563b7e77dbad?q=80&w=800&auto=format&fit=crop" "$base\gemstones\ruby.jpg"
Download-Image "https://images.unsplash.com/photo-1584347576571-081e64903328?q=80&w=800&auto=format&fit=crop" "$base\gemstones\diamond.jpg"

Write-Host "`n=== Downloading Lifestyle Images ===" -ForegroundColor Cyan
Download-Image "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop" "$base\lifestyle\lifestyle-minimalist.jpg"
Download-Image "https://images.unsplash.com/photo-1599643478524-fb66f70362f7?q=80&w=800&auto=format&fit=crop" "$base\lifestyle\lifestyle-classicist.jpg"
Download-Image "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop" "$base\lifestyle\lifestyle-maximalist.jpg"
Download-Image "https://images.unsplash.com/photo-1601297746146-563b7e77dbad?q=80&w=2000&auto=format&fit=crop" "$base\lifestyle\editorial-full.jpg"
Download-Image "https://images.unsplash.com/photo-1596740156385-e11de6071911?q=80&w=800&auto=format&fit=crop" "$base\lifestyle\stack-portrait-01.jpg"
Download-Image "https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=800&auto=format&fit=crop" "$base\lifestyle\stack-portrait-02.jpg"
Download-Image "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop" "$base\lifestyle\ring-detail-01.jpg"
Download-Image "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop" "$base\lifestyle\ring-detail-02.jpg"

Write-Host "`n=== Downloading Background / Banner Images ===" -ForegroundColor Cyan
Download-Image "https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=2000&auto=format&fit=crop" "$base\backgrounds\newsletter-bg.jpg"

Write-Host "`n=== Downloading Instagram Gallery Images ===" -ForegroundColor Cyan
Download-Image "https://images.unsplash.com/photo-1599643478514-4a220268cc6a?q=80&w=400&auto=format&fit=crop" "$base\lifestyle\instagram-01.jpg"
Download-Image "https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=400&auto=format&fit=crop" "$base\lifestyle\instagram-02.jpg"
Download-Image "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=400&auto=format&fit=crop" "$base\lifestyle\instagram-03.jpg"
Download-Image "https://images.unsplash.com/photo-1615655406736-b3f50ef90f9b?q=80&w=400&auto=format&fit=crop" "$base\lifestyle\instagram-04.jpg"

Write-Host "`n=== All downloads complete! ===" -ForegroundColor Cyan
Write-Host "Now run: node convert-to-webp.js" -ForegroundColor Yellow
