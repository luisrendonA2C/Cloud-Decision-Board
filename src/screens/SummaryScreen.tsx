import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, CheckCircle2, RotateCcw, FileText, Target, Layers, TrendingUp, AlertTriangle, ArrowRight, FileJson } from 'lucide-react';
import { useNavigation } from '../contexts/NavigationContext';

export function SummaryScreen() {
  const { state, reset } = useNavigation();
  const summary = state.mockResults?.summary;
  const challenge = state.challengeData;
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  if (!summary) return null;

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const getReportTitle = () => {
    const company = challenge?.companyName || 'Empresa';
    const date = new Date().toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    return `Cloud Decision Board - ${company} - ${date}`;
  };

  const getFileName = (extension: string) => {
    const company = challenge?.companyName?.replace(/\s+/g, '_') || 'Empresa';
    const date = new Date().toISOString().split('T')[0];
    return `CloudDecisionBoard_${company}_${date}.${extension}`;
  };

  const generateHTMLReport = useCallback(() => {
    const company = challenge?.companyName || 'Empresa';
    const industry = challenge?.industry || 'Industria';
    const size = challenge?.companySize || '';
    const date = new Date().toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${getReportTitle()}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #0F172A;
      color: #F8FAFC;
      line-height: 1.6;
      padding: 40px 20px;
    }
    .container {
      max-width: 800px;
      margin: 0 auto;
      background: #1E293B;
      border-radius: 16px;
      padding: 40px;
      border: 1px solid #334155;
    }
    .header {
      text-align: center;
      margin-bottom: 40px;
      padding-bottom: 30px;
      border-bottom: 2px solid #334155;
    }
    .logo {
      font-size: 28px;
      font-weight: 700;
      color: #3B82F6;
      margin-bottom: 8px;
    }
    .subtitle {
      font-size: 14px;
      color: #06B6D4;
      margin-bottom: 20px;
    }
    .meta {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 12px;
      margin-top: 20px;
      text-align: left;
    }
    .meta-item {
      background: #0F172A;
      padding: 12px 16px;
      border-radius: 8px;
      border: 1px solid #334155;
    }
    .meta-label {
      font-size: 11px;
      color: #64748B;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }
    .meta-value {
      font-size: 14px;
      color: #F8FAFC;
      font-weight: 500;
    }
    .section {
      margin-bottom: 30px;
      padding: 24px;
      background: #0F172A;
      border-radius: 12px;
      border: 1px solid #334155;
    }
    .section-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 16px;
    }
    .section-icon {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
    }
    .section-title {
      font-size: 18px;
      font-weight: 600;
      color: #F8FAFC;
    }
    .section-content {
      font-size: 15px;
      color: #CBD5E1;
      line-height: 1.7;
    }
    .next-steps {
      list-style: none;
      padding: 0;
    }
    .next-steps li {
      padding: 8px 0;
      padding-left: 24px;
      position: relative;
      color: #CBD5E1;
      font-size: 14px;
    }
    .next-steps li::before {
      content: '→';
      position: absolute;
      left: 0;
      color: #06B6D4;
      font-weight: bold;
    }
    .footer {
      text-align: center;
      margin-top: 40px;
      padding-top: 30px;
      border-top: 2px solid #334155;
      color: #64748B;
      font-size: 13px;
    }
    .badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
      margin-top: 8px;
    }
    .badge-ai {
      background: #3B82F620;
      color: #3B82F6;
      border: 1px solid #3B82F640;
    }
    @media print {
      body { background: white; color: black; }
      .container { background: white; border: 1px solid #ccc; }
      .section { background: #f8f9fa; border: 1px solid #e2e8f0; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">Cloud Decision Board</div>
      <div class="subtitle">Virtual AWS Advisory Team</div>
      <div class="badge badge-ai">Powered by Multi-Agent AI</div>
      <div class="meta">
        <div class="meta-item">
          <div class="meta-label">Empresa</div>
          <div class="meta-value">${company}</div>
        </div>
        <div class="meta-item">
          <div class="meta-label">Industria</div>
          <div class="meta-value">${industry}</div>
        </div>
        <div class="meta-item">
          <div class="meta-label">Tamaño</div>
          <div class="meta-value">${size} empleados</div>
        </div>
        <div class="meta-item">
          <div class="meta-label">Fecha</div>
          <div class="meta-value">${date}</div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-header">
        <div class="section-icon" style="background: #EF444420; color: #EF4444;">⚠</div>
        <div class="section-title">Problema</div>
      </div>
      <div class="section-content">${summary.problem}</div>
    </div>

    <div class="section">
      <div class="section-header">
        <div class="section-icon" style="background: #10B98120; color: #10B981;">✓</div>
        <div class="section-title">Recomendación Estratégica</div>
      </div>
      <div class="section-content">${summary.recommendation}</div>
    </div>

    <div class="section">
      <div class="section-header">
        <div class="section-icon" style="background: #FF990020; color: #FF9900;">☁</div>
        <div class="section-title">Arquitectura Propuesta</div>
      </div>
      <div class="section-content">${summary.architectureOverview}</div>
    </div>

    <div class="section">
      <div class="section-header">
        <div class="section-icon" style="background: #3B82F620; color: #3B82F6;">📈</div>
        <div class="section-title">Impacto Esperado</div>
      </div>
      <div class="section-content">${summary.impact}</div>
    </div>

    <div class="section">
      <div class="section-header">
        <div class="section-icon" style="background: #F59E0B20; color: #F59E0B;">⚡</div>
        <div class="section-title">Riesgos Identificados</div>
      </div>
      <div class="section-content">${summary.risks}</div>
    </div>

    <div class="section">
      <div class="section-header">
        <div class="section-icon" style="background: #06B6D420; color: #06B6D4;">→</div>
        <div class="section-title">Próximos Pasos</div>
      </div>
      <ul class="next-steps">
        ${summary.nextSteps.map(step => `<li>${step}</li>`).join('')}
      </ul>
    </div>

    <div class="footer">
      <p>Generado por Cloud Decision Board — Comité Virtual de Especialistas AWS</p>
      <p style="margin-top: 8px; font-size: 11px;">Este informe es un resumen ejecutivo del análisis realizado por agentes de IA especializados.</p>
    </div>
  </div>
</body>
</html>`;

    return html;
  }, [summary, challenge]);

  const generateJSONData = useCallback(() => {
    const data = {
      report: {
        title: getReportTitle(),
        generatedAt: new Date().toISOString(),
        version: '1.0',
      },
      challenge: challenge || null,
      analysis: {
        agentReviews: state.mockResults?.agentReviews || [],
        consensus: state.mockResults?.consensus || null,
      },
      roadmap: state.mockResults?.roadmap || [],
      executiveSummary: summary,
    };
    return JSON.stringify(data, null, 2);
  }, [summary, challenge, state]);

  const handleExportHTML = () => {
    const html = generateHTMLReport();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = getFileName('html');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToastMessage('Informe HTML exportado exitosamente');
  };

  const handleExportJSON = () => {
    const json = generateJSONData();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = getFileName('json');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToastMessage('Datos JSON exportados exitosamente');
  };

  const sections = [
    { icon: FileText, title: 'Problema', content: summary.problem, color: '#EF4444' },
    { icon: Target, title: 'Recomendación', content: summary.recommendation, color: '#10B981' },
    { icon: Layers, title: 'Arquitectura', content: summary.architectureOverview, color: '#FF9900' },
    { icon: TrendingUp, title: 'Impacto', content: summary.impact, color: '#3B82F6' },
    { icon: AlertTriangle, title: 'Riesgos', content: summary.risks, color: '#F59E0B' },
    { icon: ArrowRight, title: 'Próximos Pasos', content: summary.nextSteps.join(' • '), color: '#06B6D4' },
  ];

  return (
    <div className="min-h-screen bg-bg-primary p-6 md:p-10 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Resumen Ejecutivo</h1>
          <p className="text-text-secondary">Informe consolidado del análisis del comité virtual</p>
        </motion.div>

        <div className="space-y-4">
          {sections.map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-bg-secondary/60 border border-bg-tertiary/50 rounded-xl p-5"
            >
              <div className="flex items-center gap-2 mb-2">
                <section.icon className="w-4 h-4" style={{ color: section.color }} />
                <h3 className="text-sm font-semibold text-text-primary">{section.title}</h3>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{section.content}</p>
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={handleExportHTML}
            className="inline-flex items-center gap-2 px-6 py-3 bg-cloud-blue hover:bg-cloud-blue-light text-white font-semibold rounded-xl transition-colors"
          >
            <Download className="w-4 h-4" />
            Exportar HTML
          </button>
          <button
            onClick={handleExportJSON}
            className="inline-flex items-center gap-2 px-6 py-3 bg-bg-secondary border border-bg-tertiary hover:border-cloud-blue/40 text-text-secondary hover:text-text-primary font-medium rounded-xl transition-colors"
          >
            <FileJson className="w-4 h-4" />
            Exportar JSON
          </button>
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-6 py-3 bg-bg-secondary border border-bg-tertiary text-text-secondary hover:text-text-primary font-medium rounded-xl transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Nuevo análisis
          </button>
        </motion.div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 bg-success-green/90 text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 z-50"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-medium text-sm">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
